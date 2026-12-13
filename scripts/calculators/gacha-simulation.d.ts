interface AlternativePity {
    item: string;
    chance: number;
}

interface PityOdds {
    chance: number;
    pity: number;
    priority: number;
    alternatives?: AlternativePity[];
}

interface PityItem {
    odds: PityOdds;
    sinceLast: number;
}

interface PityBuildup {
    pity: number;
    chanceTable: Record<string, number>;
    pityOdds: number;
    odds: PityOdds;
}

interface RollBuildup {
    accumulated: number;
    chance: number;
}