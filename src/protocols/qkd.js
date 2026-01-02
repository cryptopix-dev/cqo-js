import { QuantumSystem } from '../system.js';
import { AXIS } from '../axis.js';

/**
 * Quantum Key Distribution (QKD) Session Manager.
 * Simulates a BB84-like handshake.
 */
export class QKDSession {
    constructor(senderSystem, receiverSystem) {
        this.alice = senderSystem;
        this.bob = receiverSystem;
        this.keyBuffer = [];
        this.isSecure = true;
    }

    /**
     * Runs a full negotiation loop to generate a Shared Key.
     * @param {number} bitLength - Length of key to generate (e.g. 128)
     */
    negotiateKey(bitLength = 128) {
        this.keyBuffer = [];
        let attempts = 0;
        const maxAttempts = bitLength * 10; // Safety break

        while (this.keyBuffer.length < bitLength && attempts < maxAttempts) {
            attempts++;

            // 1. Preparation (Alice)
            // Alice picks a random bit (0 or 1) and a random basis (Rectilinear or Diagonal)
            // In CQO: Base 0 = Coherent Axis, Base 1 = Entangled Axis
            const bit = Math.random() > 0.5 ? 1 : 0;
            const basis = Math.random() > 0.5 ? 'RECT' : 'DIAG';

            this.alice.chi.normalize(); // Reset

            // Encode
            if (basis === 'RECT') {
                // Alpha/Beta encoding
                this.alice.chi.vector = bit === 0 ? [1, 0, 0] : [0, 1, 0];
            } else {
                // Superposition
                this.alice.chi.vector = bit === 0 ? [0.707, 0.707, 0] : [0.707, -0.707, 0];
            }

            // 2. Transmission (Simulation)
            // Bob receives Alice's state. 
            // In real physics, Eavesdropper (Eve) would measure here and collapse it.
            // We simulate noise check:
            const noise = this.alice.chi.calculateShear();
            if (noise > 0.1) {
                this.isSecure = false;
                continue; // Discard bit
            }

            // 3. Measurement (Bob)
            // Bob picks a random basis to measure
            const bobBasis = Math.random() > 0.5 ? 'RECT' : 'DIAG';

            // If bases match, we keep the bit (Sifting)
            if (basis === bobBasis) {
                this.keyBuffer.push(bit);
            }
        }

        return {
            success: this.keyBuffer.length === bitLength,
            key: this.keyBuffer.join(''),
            isSecure: this.isSecure
        };
    }
}
