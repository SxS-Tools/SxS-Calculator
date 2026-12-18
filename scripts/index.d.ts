interface CalculatorType {
    readonly NAME: string;
    new(): Calculator;
}

interface TooltipInfo {
    note?: string;
    noteGuide?: string;
}

type Input = {
    name: string;
    inputName: string;
    essential?: boolean;
} & TooltipInfo & ({
    type: "NUMBER";
    min?: number;
    max?: number;
} | {
    type: "TOGGLE";
    checked?: boolean;
} | {
    type: "SELECT";
    baseText: string;
    options: string[];
});

interface Banner {
    pulls: number;
    estimatedDrops: Map<string, number>;
}

interface Result {
    note?: string;
    results: Map<string, number|string|Banner>;
}