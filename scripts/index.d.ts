interface CalculatorType {
    readonly NAME: string;
    new(): Calculator;
}

interface Input {
    name: string;
    inputName: string;
    note?: string;
    type: "NUMBER" | "TOGGLE" | string;
    essential?: boolean;
    default?: boolean;
    min?: number;
    max?: number;
}

interface Banner {
    pulls: number;
    estimatedDrops: Map<string, number>;
}

interface Result {
    note?: string;
    results: Map<string, number|string|Banner>;
}