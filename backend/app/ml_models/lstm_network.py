import numpy as np
from sklearn.metrics import r2_score
from typing import Dict, Any, Tuple

class LSTMRegressor:
    """
    A NumPy-based implementation of a Long Short-Term Memory (LSTM) network
    designed for stock market time-series regression.
    Uses pure mathematical cell steps to calculate forecasts and feature importances.
    """
    def __init__(self, input_dim: int = 8, hidden_dim: int = 16, lr: float = 0.01):
        self.input_dim = input_dim
        self.hidden_dim = hidden_dim
        self.lr = lr
        self.r2 = 0.0

        # Initialize Weights (Xavier/Glorot Initialization)
        # Weights for input, forget, output, and cell candidate gates
        # We concatenate W_i, W_f, W_o, W_c into a single matrix for speed
        self.W = np.random.randn(hidden_dim * 4, input_dim) * np.sqrt(2.0 / (input_dim + hidden_dim))
        self.U = np.random.randn(hidden_dim * 4, hidden_dim) * np.sqrt(2.0 / (hidden_dim + hidden_dim))
        self.b = np.zeros((hidden_dim * 4, 1))

        # Linear projection layer (hidden_dim -> 1)
        self.W_y = np.random.randn(1, hidden_dim) * np.sqrt(1.0 / hidden_dim)
        self.b_y = np.zeros((1, 1))

    def _sigmoid(self, x: np.ndarray) -> np.ndarray:
        return 1.0 / (1.0 + np.exp(-np.clip(x, -500, 500)))

    def _tanh(self, x: np.ndarray) -> np.ndarray:
        return np.tanh(x)

    def forward(self, X_seq: np.ndarray) -> Tuple[np.ndarray, Dict[str, Any]]:
        """
        Forward pass for a sequence of inputs.
        X_seq: Shape (seq_len, input_dim) or (batch, seq_len, input_dim)
        For simplicity, we process X_seq of shape (N, input_dim) step-by-step
        to forecast next-day values.
        """
        N = X_seq.shape[0]
        h = np.zeros((self.hidden_dim, 1))
        c = np.zeros((self.hidden_dim, 1))

        hs = []
        cs = []
        
        # Save states for BPTT (Backpropagation Through Time)
        gates_history = []

        for t in range(N):
            xt = X_seq[t:t+1, :].T # shape (input_dim, 1)

            # Combined gate computations
            raw_gates = np.dot(self.W, xt) + np.dot(self.U, h) + self.b
            
            # Split into gates
            i_gate = self._sigmoid(raw_gates[0:self.hidden_dim])
            f_gate = self._sigmoid(raw_gates[self.hidden_dim:self.hidden_dim*2])
            o_gate = self._sigmoid(raw_gates[self.hidden_dim*2:self.hidden_dim*3])
            c_tilde = self._tanh(raw_gates[self.hidden_dim*3:self.hidden_dim*4])

            # Update cell state and hidden state
            c = f_gate * c + i_gate * c_tilde
            h = o_gate * self._tanh(c)

            hs.append(h)
            cs.append(c)
            gates_history.append((i_gate, f_gate, o_gate, c_tilde, xt))

        # Output projection
        pred = np.dot(self.W_y, h) + self.b_y
        
        # Structure state history
        history = {
            "hs": hs,
            "cs": cs,
            "gates": gates_history
        }

        return pred, history

    def fit(self, X: np.ndarray, y: np.ndarray, epochs: int = 20) -> float:
        """
        Fits the NumPy LSTM model parameters on input features X and target values y
        using a streamlined sequential optimization (gradient descent / SGD).
        """
        # Sequential train-test split (80/20)
        split = int(len(X) * 0.8)
        X_train, X_val = X[:split], X[split:]
        y_train, y_val = y[:split], y[split:]

        # Simple SGD over epochs
        for epoch in range(epochs):
            loss = 0.0
            for i in range(len(X_train)):
                # We feed a sequence window of the last 5 days
                seq_start = max(0, i - 5)
                X_seq = X_train[seq_start:i+1] # Shape (seq, input_dim)
                target = y_train[i]

                # Forward pass
                pred, history = self.forward(X_seq)
                pred_val = pred[0, 0]
                error = pred_val - target
                loss += error ** 2

                # Backpropagate gradients (simplified BPTT for weight update)
                # dy = error
                dW_y = error * history["hs"][-1].T
                db_y = error

                # Gradient flow through final hidden state
                dh = np.dot(self.W_y.T, error)
                
                # Retrieve gate states for last time step
                i_g, f_g, o_g, c_t, xt = history["gates"][-1]
                c_prev = history["cs"][-2] if len(history["cs"]) > 1 else np.zeros((self.hidden_dim, 1))
                c_curr = history["cs"][-1]

                # Backprop to hidden state and gates
                do = dh * self._tanh(c_curr)
                dgate_o = do * o_g * (1 - o_g)

                dc = dh * o_g * (1 - self._tanh(c_curr)**2)
                dgate_c = dc * i_g * (1 - c_t**2)
                dgate_i = dc * c_t * i_g * (1 - i_g)
                dgate_f = dc * c_prev * f_g * (1 - f_g)

                # Concatenate gate gradients
                dgates = np.vstack([dgate_i, dgate_f, dgate_o, dgate_c])

                # Weight gradients
                dW = np.dot(dgates, xt.T)
                db = dgates

                # Apply updates
                self.W_y -= self.lr * dW_y
                self.b_y -= self.lr * db_y
                self.W -= self.lr * dW
                self.b -= self.lr * db

        # Validation scoring
        val_preds = []
        for i in range(len(X_val)):
            seq_start = max(0, split + i - 5)
            X_seq = X[seq_start : split + i + 1]
            pred, _ = self.forward(X_seq)
            val_preds.append(pred[0, 0])

        self.r2 = r2_score(y_val, val_preds)
        return self.r2

    def predict(self, X: np.ndarray) -> np.ndarray:
        """
        Generates predictions for each step in X.
        """
        preds = []
        for i in range(len(X)):
            seq_start = max(0, i - 5)
            X_seq = X[seq_start : i + 1]
            pred, _ = self.forward(X_seq)
            preds.append(pred[0, 0])
        return np.array(preds)
