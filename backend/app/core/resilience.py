import time
import functools
import logging
import asyncio
from typing import Callable, Any, Dict, Optional

logger = logging.getLogger("quant_resilience")
logging.basicConfig(level=logging.INFO)

class CircuitBreaker:
    """
    Structural state machine supporting CLOSED, OPEN, and HALF-OPEN states
    to protect downstream external APIs (yFinance, Polymarket) from cascade failures.
    """
    def __init__(self, failure_threshold: int = 3, recovery_timeout: int = 30):
        self.failure_threshold = failure_threshold
        self.recovery_timeout = recovery_timeout
        self.state = "CLOSED"  # CLOSED, OPEN, HALF-OPEN
        self.failure_count = 0
        self.last_state_change = time.time()

    def record_success(self):
        self.failure_count = 0
        if self.state != "CLOSED":
            logger.info(f"🔄 CIRCUIT '{self.state}' -> CLOSED: Connections restored successfully.")
            self.state = "CLOSED"
            self.last_state_change = time.time()

    def record_failure(self):
        self.failure_count += 1
        logger.warning(f"🚨 CIRCUIT: Failure registered ({self.failure_count}/{self.failure_threshold}).")
        if self.failure_count >= self.failure_threshold and self.state != "OPEN":
            logger.error(f"🚨 CIRCUIT: Failure threshold crossed. TRIP OPEN for {self.recovery_timeout} seconds.")
            self.state = "OPEN"
            self.last_state_change = time.time()

    def allow_request(self) -> bool:
        if self.state == "CLOSED":
            return True
            
        if self.state == "OPEN":
            # Cooldown duration elapsed?
            if time.time() - self.last_state_change > self.recovery_timeout:
                logger.warning("🔄 CIRCUIT: Cooldown elapsed. Transitioning to HALF-OPEN trial request.")
                self.state = "HALF-OPEN"
                self.last_state_change = time.time()
                return True
            return False
            
        if self.state == "HALF-OPEN":
            return True
            
        return True

# Keep tracking registries for circuit breaker mappings
_CIRCUITS_REGISTRY: Dict[str, CircuitBreaker] = {}

def circuit_breaker(
    registry_key: str, 
    failure_threshold: int = 3, 
    recovery_timeout: int = 30, 
    fallback_func: Optional[Callable[..., Any]] = None
):
    """
    Downstream service Circuit Breaker decorator.
    If circuit is tripped OPEN, routes execution to fallback_func or structured stale payload.
    """
    def decorator(func: Callable[..., Any]):
        if registry_key not in _CIRCUITS_REGISTRY:
            _CIRCUITS_REGISTRY[registry_key] = CircuitBreaker(
                failure_threshold=failure_threshold, 
                recovery_timeout=recovery_timeout
            )
        circuit = _CIRCUITS_REGISTRY[registry_key]

        @functools.wraps(func)
        async def async_wrapper(*args, **kwargs):
            if not circuit.allow_request():
                logger.warning(f"🚨 CIRCUIT BREAKER OPEN '{registry_key}': Bypassing down network call.")
                if fallback_func:
                    return await fallback_func(*args, **kwargs) if asyncio.iscoroutinefunction(fallback_func) else fallback_func(*args, **kwargs)
                return {"status": "degraded", "message": f"Circuit breaker '{registry_key}' currently tripped OPEN.", "data": []}

            try:
                res = await func(*args, **kwargs)
                circuit.record_success()
                return res
            except Exception as e:
                circuit.record_failure()
                logger.error(f"❌ CIRCUIT failure registered under key '{registry_key}': {e}")
                if fallback_func:
                    return await fallback_func(*args, **kwargs) if asyncio.iscoroutinefunction(fallback_func) else fallback_func(*args, **kwargs)
                return {"status": "degraded", "message": f"Circuit breaker fallback execution: {str(e)}", "data": []}

        @functools.wraps(func)
        def sync_wrapper(*args, **kwargs):
            if not circuit.allow_request():
                logger.warning(f"🚨 CIRCUIT BREAKER OPEN '{registry_key}': Bypassing down network call.")
                if fallback_func:
                    return fallback_func(*args, **kwargs)
                return {"status": "degraded", "message": f"Circuit breaker '{registry_key}' currently tripped OPEN.", "data": []}

            try:
                res = func(*args, **kwargs)
                circuit.record_success()
                return res
            except Exception as e:
                circuit.record_failure()
                logger.error(f"❌ CIRCUIT failure registered under key '{registry_key}': {e}")
                if fallback_func:
                    return fallback_func(*args, **kwargs)
                return {"status": "degraded", "message": f"Circuit breaker fallback execution: {str(e)}", "data": []}

        return async_wrapper if asyncio.iscoroutinefunction(func) else sync_wrapper
    return decorator
