export namespace AXIS {
    const COHERENCE: string;
    const ENTANGLEMENT: string;
    const DECOHERENCE: string;
}

export class ChromaticState {
    vector: [number, number, number];
    constructor(alpha?: number, beta?: number, gamma?: number);

    get c0(): number;
    get c1(): number;
    get c2(): number;

    normalize(): void;
    evolve(delta: number): void;
    interact(shearIntensity?: number): number;
    calculateShear(): number;
    measure(): string;
}

export class QuantumSystem {
    id: string;
    chi: ChromaticState;
    entangledPartner: QuantumSystem | null;

    constructor(id: string);
    entangle(otherSystem: QuantumSystem): void;
    checkCorrelation(): number;
}
