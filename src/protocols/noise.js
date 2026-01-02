/**
 * Quantum Noise Generator (QNG).
 * Simulates environmental decoherence using Deterministic Chaos.
 */
export class NoiseEngine {

    constructor(seed = 0.5) {
        this.x = seed;
    }

    /**
     * Generates a "Chaotic Drift" to apply to a quantum state.
     * Uses the Logistic Map: x_n+1 = r * x_n * (1 - x_n)
     * @returns {number} - A float between 0.0 and 1.0 representing noise intensity.
     */
    drift() {
        const r = 3.99; // Chaos region
        this.x = r * this.x * (1 - this.x);
        return this.x * 0.1; // Scale down to 10% max variance
    }
}
