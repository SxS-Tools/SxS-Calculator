interface Input {
    name: string;
    inputName: string;
    note?: string;
    type: "NUMBER" | "TOGGLE" | string;
    default?: boolean;
    min?: number;
    max?: number;
}