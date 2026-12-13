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

interface Result {
    note?: string;
    results: Map<string, number|string>;
}