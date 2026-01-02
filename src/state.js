import { AXIS } from './axis.js';

/**
 * Represents the Chromatic Manifold space C.
 * Uses a normalized 3-vector representation.
 */
export class ChromaticState {
    constructor(alpha = 1, beta = 0, gamma = 0) {
        this.vector = [alpha, beta, gamma];
        this.normalize();
    }

    get c0() { return this.vector[0]; }
    get c1() { return this.vector[1]; }
    get c2() { return this.vector[2]; }

    normalize() {
        const mag = Math.sqrt(
            this.vector[0] ** 2 + this.vector[1] ** 2 + this.vector[2] ** 2
        );
        if (mag === 0) {
            this.vector = [1, 0, 0];
        } else {
            this.vector[0] /= mag;
            this.vector[1] /= mag;
            this.vector[2] /= mag;
        }
    }

    /**
     * Standard Unitary Evolution U(t)
     * Rotates the state within the valid coherence-entanglement plane (Cr0-Cr1).
     */
    evolve(delta) {
        const theta = delta * 0.5;
        const [c0, c1] = this.vector;

        const nextC0 = c0 * Math.cos(theta) - c1 * Math.sin(theta);
        const nextC1 = c0 * Math.sin(theta) + c1 * Math.cos(theta);

        this.vector[0] = nextC0;
        this.vector[1] = nextC1;
        this.normalize();
    }

    /**
     * Applies "Chromatic Shear" - the ontological definition of "Interaction".
     * Rotates mass from Coherence (C0) into Decoherence (C2).
     */
    interact(shearIntensity = 0.1) {
        const phi = shearIntensity;
        const [c0, , c2] = this.vector;

        const nextC0 = c0 * Math.cos(phi) - c2 * Math.sin(phi);
        const nextC2 = c0 * Math.sin(phi) + c2 * Math.cos(phi);

        this.vector[0] = nextC0;
        this.vector[2] = nextC2;
        this.normalize();

        return this.calculateShear();
    }

    calculateShear() {
        return Math.abs(this.vector[2]);
    }

    measure() {
        const r = Math.random();
        const sq = (x) => x * x;

        const p0 = sq(this.vector[0]);
        const p1 = sq(this.vector[1]);

        let outcome;
        if (r < p0) {
            outcome = AXIS.COHERENCE;
            this.vector = [1, 0, 0];
        } else if (r < p0 + p1) {
            outcome = AXIS.ENTANGLEMENT;
            this.vector = [0, 1, 0];
        } else {
            outcome = AXIS.DECOHERENCE;
            this.vector = [0, 0, 1];
        }
        return outcome;
    }
}
