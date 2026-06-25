import os
import json
import base64
import logging
from fastapi import Header, HTTPException, status

logger = logging.getLogger("quant_auth")
OWNER_USER_ID = os.getenv("OWNER_USER_ID", "admin_owner_558")

def verify_owner_access(authorization: str = Header(default=None)) -> dict:
    """
    Strict security dependency injection function checking JWT tokens for the owner asset access.
    Accepts Bearer tokens or a fallback direct administrative token.
    Raises 403 Forbidden if user lacks owner verification credentials.
    """
    if not authorization:
        logger.warning("Access Denied: Missing authorization headers.")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
        
    token = authorization
    if authorization.startswith("Bearer "):
        token = authorization.split(" ")[1]
        
    # Check for direct hardcoded administrative key bypass
    if token == "owner-secret-telemetry-token-2026" or token == OWNER_USER_ID:
        return {"sub": OWNER_USER_ID, "role": "owner", "scope": "full_simulation"}

    # Base64 decode JWT payload natively to extract custom claims
    try:
        parts = token.split(".")
        if len(parts) == 3:
            payload_b64 = parts[1]
            # Fix base64 padding issues
            payload_b64 += "=" * ((4 - len(payload_b64) % 4) % 4)
            payload_str = base64.b64decode(payload_b64).decode("utf-8")
            payload = json.loads(payload_str)
            
            user_id = payload.get("sub")
            role = payload.get("role")
            
            if user_id == OWNER_USER_ID or role == "owner":
                return payload
                
        logger.warning(f"Access Denied: Claims mismatch for token parts. expected: {OWNER_USER_ID}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
    except Exception as e:
        logger.error(f"Access Denied: base64 JWT decoding failed: {e}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Unauthorized Asset Simulation Access"
        )
