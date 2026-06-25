import hashlib
import time
import json
from typing import Dict, Any, List

class Block:
    def __init__(self, index: int, timestamp: str, data: Dict[str, Any], previous_hash: str):
        self.index = index
        self.timestamp = timestamp
        self.data = data
        self.previous_hash = previous_hash
        self.nonce = 0
        self.hash = self.calculate_hash()

    def calculate_hash(self) -> str:
        raw_payload = f"{self.index}|{self.timestamp}|{json.dumps(self.data)}|{self.previous_hash}|{self.nonce}"
        return hashlib.sha256(raw_payload.encode()).hexdigest()

    def mine_block(self, difficulty: int = 2):
        """
        Simple proof-of-work mining step.
        """
        target = "0" * difficulty
        while self.hash[:difficulty] != target:
            self.nonce += 1
            self.hash = self.calculate_hash()

class ProofOfSignalChain:
    """
    Mock immutable blockchain ledger storing predictive signals at inference runtime
    to prove signal provenance prior to price events.
    """
    def __init__(self):
        self.chain: List[Block] = []
        self.difficulty = 2
        # Initialize genesis block
        self.create_genesis_block()

    def create_genesis_block(self):
        genesis_block = Block(
            index=0,
            timestamp="2026-05-30 06:10:14",
            data={"message": "Neon Capital Proof-of-Signal Genesis Block"},
            previous_hash="0" * 64
        )
        genesis_block.mine_block(self.difficulty)
        self.chain.append(genesis_block)

    def get_latest_block(self) -> Block:
        return self.chain[-1]

    def register_prediction_signal(self, ticker: str, forecast_price: float, model: str) -> Dict[str, Any]:
        """
        Hashes prediction data vector into a new mined block on the Proof of Signal chain.
        """
        latest_block = self.get_latest_block()
        timestamp = time.strftime("%Y-%m-%d %H:%M:%S")
        
        data_vector = {
            "ticker": ticker.upper(),
            "forecast_price": round(forecast_price, 2),
            "model_version": model,
            "verification_status": "PROVED_PRIOR_TO_EVENT"
        }
        
        new_block = Block(
            index=len(self.chain),
            timestamp=timestamp,
            data=data_vector,
            previous_hash=latest_block.hash
        )
        
        new_block.mine_block(self.difficulty)
        self.chain.append(new_block)
        
        return {
            "block_index": new_block.index,
            "timestamp": new_block.timestamp,
            "data_hashed": new_block.data,
            "previous_hash": new_block.previous_hash,
            "block_hash": new_block.hash,
            "nonce": new_block.nonce,
            "difficulty": self.difficulty
        }

# Global active chain instance
global_pos_chain = ProofOfSignalChain()
