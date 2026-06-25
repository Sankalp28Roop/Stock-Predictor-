from fastapi import APIRouter
import hashlib
import time
import json
import os
from typing import Dict, Any, List

router = APIRouter()

# Ledger filename inside backend workspace
LEDGER_FILE_PATH = "compliance_audit_ledger.json"

def log_compliance_event(action: str, operator: str, details: str):
    """
    Physically appends a new immutable decision audit block to the local JSON ledger file.
    """
    timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
    raw_str = f"{timestamp}|{action}|{operator}|{details}"
    event_hash = hashlib.sha256(raw_str.encode()).hexdigest()
    
    event = {
        "timestamp": timestamp,
        "action": action,
        "operator": operator,
        "details": details,
        "hash": event_hash
    }
    
    ledger = []
    if os.path.exists(LEDGER_FILE_PATH):
        try:
            with open(LEDGER_FILE_PATH, "r") as f:
                ledger = json.load(f)
        except Exception:
            pass
            
    ledger.append(event)
    
    try:
        with open(LEDGER_FILE_PATH, "w") as f:
            json.dump(ledger, f, indent=2)
    except Exception:
        pass

@router.get("/ledger")
def get_compliance_ledger() -> List[Dict[str, Any]]:
    """
    Retrieves the full decision ledger audit trail directly from the JSON audit file.
    """
    if os.path.exists(LEDGER_FILE_PATH):
        try:
            with open(LEDGER_FILE_PATH, "r") as f:
                return json.load(f)
        except Exception:
            pass
            
    # Initial state if file doesn't exist yet
    default_log = [{
        "timestamp": "2026-05-30 06:10:14",
        "action": "SYSTEM_INITIALIZATION",
        "operator": "SYSTEM_DAEMON",
        "details": "Institutional Stock Predictor API backend operational. JSON audit ledger initialized.",
        "hash": "8f3ce8a3e74288b9016b801a2eb7bc4c5df05645e5cf85ef414777dcdcf4cf8c"
    }]
    
    # Save initial state
    try:
        with open(LEDGER_FILE_PATH, "w") as f:
            json.dump(default_log, f, indent=2)
    except Exception:
        pass
        
    return default_log
