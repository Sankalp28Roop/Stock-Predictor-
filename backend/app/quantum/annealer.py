import numpy as np
from typing import Dict, Any, List

class QuantumInspiredAnnealer:
    """
    Solves multi-asset portfolio boundary optimization problems using a
    quantum-inspired simulated annealing (QSA) algorithm on classical architectures.
    Minimizes energy: E(w) = - Return(w) + lambda * Variance(w) subject to sum(w) = 1.
    """
    def __init__(self, tickers: List[str], expected_returns: np.ndarray, covariance_matrix: np.ndarray):
        self.tickers = tickers
        self.expected_returns = expected_returns
        self.covariance_matrix = covariance_matrix
        self.num_assets = len(tickers)

    def compute_energy(self, weights: np.ndarray, lambda_factor: float = 0.5) -> float:
        """
        Calculates energy state of the weight distribution.
        """
        portfolio_return = np.dot(weights, self.expected_returns)
        portfolio_variance = np.dot(weights.T, np.dot(self.covariance_matrix, weights))
        
        # Energy: we want to maximize return (minimize negative return) and minimize variance
        return -portfolio_return + (lambda_factor * portfolio_variance)

    def optimize(self, initial_temp: float = 100.0, cooling_rate: float = 0.95, max_steps: int = 200) -> Dict[str, Any]:
        """
        Finds optimal weights by cooling temperatures and accepting transitions.
        """
        # Start with uniform weights
        current_weights = np.ones(self.num_assets) / self.num_assets
        current_energy = self.compute_energy(current_weights)
        
        best_weights = current_weights.copy()
        best_energy = current_energy

        temp = initial_temp
        
        # Simulated Annealing Loop
        for step in range(max_steps):
            if temp < 1e-4:
                break
                
            # Randomly perturb weights slightly
            # Choose a random asset to increase and another to decrease
            i, j = np.random.choice(self.num_assets, size=2, replace=False)
            step_size = np.random.uniform(0.01, 0.05)
            
            perturbed_weights = current_weights.copy()
            
            # Bound check: ensure weights stay between [0.0, 1.0]
            if perturbed_weights[i] >= step_size:
                perturbed_weights[i] -= step_size
                perturbed_weights[j] += step_size
            else:
                continue
                
            perturbed_energy = self.compute_energy(perturbed_weights)
            
            # Acceptance test
            energy_delta = perturbed_energy - current_energy
            if energy_delta < 0:
                # Accept better state
                current_weights = perturbed_weights.copy()
                current_energy = perturbed_energy
                
                # Check absolute best
                if current_energy < best_energy:
                    best_weights = current_weights.copy()
                    best_energy = current_energy
            else:
                # Accept worse state with Boltzmann probability
                prob = np.exp(-energy_delta / temp)
                if np.random.uniform(0, 1) < prob:
                    current_weights = perturbed_weights.copy()
                    current_energy = perturbed_energy

            # Cool temperature
            temp *= cooling_rate

        # Normalize weights to ensure exact sum to 1
        best_weights = best_weights / np.sum(best_weights)
        
        # Package optimal weights
        optimized_dict = {
            self.tickers[i]: round(float(best_weights[i]), 4) for i in range(self.num_assets)
        }

        # Calculate finalized portfolio return and variance
        opt_return = float(np.dot(best_weights, self.expected_returns))
        opt_variance = float(np.dot(best_weights.T, np.dot(self.covariance_matrix, best_weights)))

        return {
            "optimized_weights": optimized_dict,
            "expected_annualized_return": round(opt_return * 252, 4), # Annualized
            "expected_annualized_volatility": round(np.sqrt(opt_variance) * np.sqrt(252), 4),
            "final_energy_state": round(best_energy, 4),
            "convergence_steps": step
        }
