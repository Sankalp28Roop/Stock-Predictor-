from typing import List, Dict
from fastapi import Header, HTTPException, status

# Simple Mock RBAC roles
# "admin": Full compliance review, kill switch, backtesting, forecast access
# "analyst": Backtesting, forecast access
# "viewer": Forecast access only
ROLES_PERMISSIONS: Dict[str, List[str]] = {
    "admin": ["view_forecast", "run_backtest", "trigger_kill_switch", "audit_compliance"],
    "analyst": ["view_forecast", "run_backtest"],
    "viewer": ["view_forecast"]
}

def verify_api_key(api_key: str = Header(default="demo-admin-key")) -> str:
    """
    Validates API key and returns corresponding user role.
    For this demo, we accept 'demo-admin-key', 'demo-analyst-key', or 'demo-viewer-key'.
    """
    if api_key == "demo-admin-key":
        return "admin"
    elif api_key == "demo-analyst-key":
        return "analyst"
    elif api_key == "demo-viewer-key" or api_key == "":
        return "viewer"
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API credentials"
        )

def check_permission(role: str, required_permission: str):
    """
    Helper to raise an HTTP exception if a role does not possess a required permission.
    """
    permissions = ROLES_PERMISSIONS.get(role, [])
    if required_permission not in permissions:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Access Denied: Role '{role}' lacks permission '{required_permission}'"
        )
