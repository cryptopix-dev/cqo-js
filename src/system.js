import { ChromaticState } from './state.js';

/**
 * The System Wrapper.
 */
export class QuantumSystem {
    constructor(id) {
        this.id = id;
        this.chi = new ChromaticState(1, 0, 0);
        this.entangledPartner = null;
    }

    entangle(otherSystem) {
        this.entangledPartner = otherSystem;
        otherSystem.entangledPartner = this;

        // Bell State initialization
        this.chi.vector = [0.707, 0.707, 0];
        otherSystem.chi.vector = [0.707, 0.707, 0];

        this.chi.normalize();
        otherSystem.chi.normalize();
    }

    checkCorrelation() {
        if (!this.entangledPartner) return 0;

        const dot = (
            this.chi.vector[0] * this.entangledPartner.chi.vector[0] +
            this.chi.vector[1] * this.entangledPartner.chi.vector[1] +
            this.chi.vector[2] * this.entangledPartner.chi.vector[2]
        );
        return Math.abs(dot);
    }
}
