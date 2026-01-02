# Color-Based Quantum Ontology (CQO) - JavaScript Library

> **The Universal Standard for Chromatic Quantum Simulation & Security.**

[![NPM Version](https://img.shields.io/npm/v/cqo-js)](https://www.npmjs.com/package/cqo-js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)

**`cqo-js`** is the official JavaScript/TypeScript implementation of the **Color-Based Quantum Ontology**. It provides a lightweight, mathematically rigorous framework for simulating quantum states and implements the **"Digital Wax"** security protocols.

---

## 📦 Installation

```bash
npm install cqo-js
# or
yarn add cqo-js
```

## 🚀 Core Features

*   **Chromatic Vectors:** 3-Axis simulation (`Cr0`, `Cr1`, `Cr2`).
*   **Unitary Evolution:** Time-based state rotation.
*   **Entanglement:** Bell State correlation logic.
*   **🛡️ Digital Sealing:** Convert File Hashes into Quantum Signatures.
*   **🔑 QKD:** Simulate Quantum Key Distribution handshake.
*   **🌊 Noise Engine:** Deterministic Chaos simulation.

---

## 📚 Usage Examples

### 1. Basic State Simulation
```javascript
import { ChromaticState } from 'cqo-js';

// Initialize a pure Coherent State (Alpha=1, Beta=0, Gamma=0)
const state = new ChromaticState(1, 0, 0);

// Evolve time (Unitary Rotation)
state.evolve(0.5); 

// Interact / Measure (Non-Unitary Shear)
const shearMetric = state.interact(0.1);
console.log(`Decoherence/Shear: ${shearMetric}`);
```

### 2. File Sealing (The "Digital Wax")
Create a unique "Quantum Signature" from any file's SHA-256 hash.

```javascript
import { FileSealer } from 'cqo-js';

const fileHash = "a3f5c2d1..."; // SHA-256 of your document
const signature = FileSealer.seal(fileHash);

console.log(signature.vector); // Unique [Cr0, Cr1, Cr2] identifier

// Verify integrity
const isValid = FileSealer.verify(signature, fileHash);
```

### 3. Quantum Key Distribution (QKD)
Simulate a secure handshake between two systems.

```javascript
import { QuantumSystem, QKDSession } from 'cqo-js';

const alice = new QuantumSystem('Alice');
const bob = new QuantumSystem('Bob');
const session = new QKDSession(alice, bob);

const result = session.negotiateKey(256); // Generate 256-bit key
if (result.success && result.isSecure) {
    console.log("Shared Secret:", result.key);
}
```

---

## 👤 Author & Support

**Created by Siddhu Chelluru**  
*Founder, CRYPTOPIX PRIVATE LIMITED*

*   **Email:** [founder@cryptopix.in](mailto:founder@cryptopix.in)
*   **Support:** [support@cryptopix.in](mailto:support@cryptopix.in)
*   **Website:** [https://cryptopix.in](https://cryptopix.in)

© 2026 CRYPTOPIX PRIVATE LIMITED. All Rights Reserved.
