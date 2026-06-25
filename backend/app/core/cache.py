import asyncio
import functools
import json
import logging
import time
from typing import Callable, Any, Optional, Dict

logger = logging.getLogger("quant_cache")
logging.basicConfig(level=logging.INFO)

# Global in-memory cache fallback store
_IN_MEMORY_CACHE: Dict[str, str] = {}
_IN_MEMORY_EXPIRES: Dict[str, float] = {}

class AsyncCache:
    """
    High-performance async cache wrapper that prioritizes connecting to Redis,
    falling back seamlessly to a high-fidelity local in-memory caching engine
    if Redis is local, offline, or the package is not installed.
    """
    def __init__(self, redis_url: str = "redis://localhost:6379/0"):
        self.redis_client = None
        self.redis_available = False
        try:
            # Lazy import to avoid crash if not installed
            import redis.asyncio as redis
            self.redis_client = redis.from_url(redis_url, socket_timeout=1.0)
            self.redis_available = True
            logger.info("⚡ REDIS: Successfully connected to caching backend.")
        except ImportError:
            logger.warning("⚠️ REDIS: redis-py is not installed. Using local in-memory fallback cache.")
        except Exception as e:
            logger.warning(f"⚠️ REDIS: Connection failed ({e}). Using local in-memory fallback cache.")

    async def get(self, key: str) -> Optional[str]:
        if self.redis_available and self.redis_client:
            try:
                val = await self.redis_client.get(key)
                if val:
                    return val.decode("utf-8") if isinstance(val, bytes) else val
            except Exception as e:
                logger.error(f"❌ REDIS: Get failed ({e}). Falling back to memory.")
        
        # Local in-memory fallback logic
        if key in _IN_MEMORY_CACHE:
            expire_at = _IN_MEMORY_EXPIRES.get(key, 0.0)
            if expire_at == 0.0 or expire_at > time.time():
                return _IN_MEMORY_CACHE[key]
            else:
                # Expired - evict safely
                del _IN_MEMORY_CACHE[key]
                if key in _IN_MEMORY_EXPIRES:
                    del _IN_MEMORY_EXPIRES[key]
        return None

    async def set(self, key: str, value: str, ttl: int = 300) -> None:
        if self.redis_available and self.redis_client:
            try:
                await self.redis_client.set(key, value, ex=ttl)
                return
            except Exception as e:
                logger.error(f"❌ REDIS: Set failed ({e}). Saving to memory.")
                
        # Local in-memory fallback logic
        _IN_MEMORY_CACHE[key] = value
        _IN_MEMORY_EXPIRES[key] = time.time() + ttl

# Global instance initialization
global_cache = AsyncCache()

def cache_response(ttl: int = 300, key_prefix: str = "cache"):
    """
    FastAPI routing response caching decorator.
    Caches responses with given TTL based on parameter serialization.
    """
    def decorator(func: Callable[..., Any]):
        @functools.wraps(func)
        async def wrapper(*args, **kwargs):
            # Formulate unique cache key from function name + serialized JSON arguments
            serializable_kwargs = {}
            for k, v in kwargs.items():
                # Avoid non-JSON serializable parameters
                if k not in ["request", "background_tasks"] and isinstance(v, (str, int, float, bool, list, dict, type(None))):
                    serializable_kwargs[k] = v
                    
            serialized_args = json.dumps(serializable_kwargs, sort_keys=True)
            cache_key = f"{key_prefix}:{func.__name__}:{serialized_args}"
            
            cached_val = await global_cache.get(cache_key)
            if cached_val:
                logger.info(f"💎 CACHE HIT [TTL={ttl}s] key: {cache_key}")
                try:
                    return json.loads(cached_val)
                except Exception:
                    return cached_val
                    
            logger.info(f"💎 CACHE MISS key: {cache_key}. Executing calculations.")
            
            # Execute underlying async/sync endpoint logic
            if asyncio.iscoroutinefunction(func):
                result = await func(*args, **kwargs)
            else:
                result = func(*args, **kwargs)
                
            try:
                await global_cache.set(cache_key, json.dumps(result), ttl=ttl)
            except Exception as e:
                logger.error(f"❌ CACHE: Failed to set key: {e}")
                
            return result
        return wrapper
    return decorator
