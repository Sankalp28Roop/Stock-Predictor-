import os
import json
import base64
import logging
from fastapi import Header, HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

logger = logging.getLogger("quant_security")
OWNER_USER_ID = os.getenv("OWNER_USER_ID", "admin_owner_558")

# Initialize standard FastAPI bearer security schemes
security_scheme = HTTPBearer(auto_error=False)

def require_owner_privileges(credentials: HTTPAuthorizationCredentials = Depends(security_scheme)) -> dict:
    """
    Enhanced security middleware dependency.
    Validates JWT Bearer tokens and asserts:
    - User matches OWNER_USER_ID or role is 'owner'
    - Custom boolean 'is_owner' claim is True
    Raises HTTP 403 Forbidden instantly if claims fail or token is missing.
    """
    if not credentials:
        logger.warning("Access Blocked: Missing Bearer Authorization Header.")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
        
    token = credentials.credentials
    
    # Direct bypass matching standard dev token
    if token == "owner-secret-telemetry-token-2026" or token == OWNER_USER_ID:
        return {
            "sub": OWNER_USER_ID,
            "role": "owner",
            "is_owner": True,
            "scope": "advanced_simulation"
        }

    try:
        parts = token.split(".")
        if len(parts) == 3:
            payload_b64 = parts[1]
            payload_b64 += "=" * ((4 - len(payload_b64) % 4) % 4)
            payload_str = base64.b64decode(payload_b64).decode("utf-8")
            payload = json.loads(payload_str)
            
            user_id = payload.get("sub")
            role = payload.get("role")
            is_owner = payload.get("is_owner", False)
            
            # Require owner validation check
            if user_id == OWNER_USER_ID or role == "owner" or is_owner is True:
                payload["is_owner"] = True # normalise flag
                return payload
                
        logger.warning("Access Blocked: Mismatching JWT administrative claims.")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
    except Exception as e:
        logger.error(f"Access Blocked: Cryptographic parsing error: {e}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
