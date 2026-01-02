import { ChromaticState } from '../state.js';

/**
 * The Digital Wax Sealing Protocol.
 * Converts a deterministic Hash (e.g., SHA-256) into a unique Chromatic Vector.
 */
export class FileSealer {

    /**
     * Seals a file hash into a Chromatic State.
     * @param {string} fileHash - Hex string of the file hash (e.g., "a3f5...")
     * @returns {ChromaticState} - The unique Quantum Signature.
     */
    static seal(fileHash) {
        // 1. Seed Generation from Hash
        // We take the first 16 chars (64 bits) to seed the angles.
        const segmentA = parseInt(fileHash.substring(0, 8), 16);
        const segmentB = parseInt(fileHash.substring(8, 16), 16);

        // 2. Map to Spherical Coordinates (Theta, Phi)
        // Normalize 32-bit int to 0..2PI range
        const maxInt = 0xFFFFFFFF;
        const theta = (segmentA / maxInt) * Math.PI; // 0 to PI (Polar)
        const phi = (segmentB / maxInt) * (2 * Math.PI); // 0 to 2PI (Azimuthal)

        // 3. Spherical to Cartesian Conversion (Standard Physics)
        // x = r * sin(theta) * cos(phi)
        // y = r * sin(theta) * sin(phi)
        // z = r * cos(theta)
        // Here, x=Alpha(C0), y=Beta(C1), z=Gamma(C2)

        let alpha = Math.sin(theta) * Math.cos(phi);
        let beta = Math.sin(theta) * Math.sin(phi);
        let gamma = Math.cos(theta);

        // 4. Enforce Coherence Domain
        // Ontological Rule: A sealed file must start "mostly coherent" (Alpha dominant).
        // We act as if we are projecting onto the C0 hemisphere.
        alpha = Math.abs(alpha) + 0.5;

        return new ChromaticState(alpha, beta, gamma);
    }

    /**
     * Verifies if a Vector matches a Hash.
     * @param {ChromaticState} vectorState 
     * @param {string} originalHash 
     */
    static verify(vectorState, originalHash) {
        const expectedState = FileSealer.seal(originalHash);

        // Dot Product Check (High Fidelity)
        const dot = (
            vectorState.c0 * expectedState.c0 +
            vectorState.c1 * expectedState.c1 +
            vectorState.c2 * expectedState.c2
        );

        // Tolerance: If > 0.999, it's the same seal.
        return dot > 0.999;
    }
}
