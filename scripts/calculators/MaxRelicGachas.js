/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class MaxRelicGachas extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Max Relic Gachas";

    /**
     * @public
     * @readonly
     */
    static COST = 8;

    /**
     * @private
     * @readonly
     */
    static GACHA_MILESTONE_REQUIREMENT = 5;

    /**
     * @private
     * @readonly
     */
    static BADGES_PER_PULL = 10;

    /**
     * @private
     * @readonly
     */
    static BADGES_PER_MILESTONE = 5;

    /**
     * @private
     * @readonly
     */
    static POINTS_PER_PULL = {
        rare: 1,
        epic: 2,
        legendary: 3,
        mythic: 5,
        elemental: 0
    };

    /**
     * @private
     * @readonly
     */
    static MILESTONE_SEQUENCE = [
        "epic", "epic", "legendary",
        "epic", "epic", "legendary",
        "epic", "epic", "legendary",
        "epic", "epic", "elemental",
        "epic", "epic", "legendary",
        "epic", "epic", "legendary",
        "epic", "epic", "legendary",
        "epic", "epic", "elemental",
        "epic", "epic", "legendary",
        "epic", "epic", "mythic"
    ];

    /**
     * @private
     * @readonly
     */
    static RARE_PULL_ODDS = {
        legendary: { chance: 0.0012 },
        legendaryShard: { chance: 0.0184, amount: 3 },
        epic: { chance: 0.01 },
        epicShard: { chance: 0.1103, amount: 3 },
        rare: { chance: 0.1246 },
        rareShard: { chance: 0.7355, amount: 3 }
    };

    /**
     * @private
     * @readonly
     */
    static EPIC_PULL_ODDS = {
        mythic: { chance: 0.0012 },
        mythicShard: { chance: 0.0276, amount: 5 },
        legendary: { chance: 0.01 },
        legendaryShard: { chance: 0.1379, amount: 5 },
        epic: { chance: 0.1246 },
        epicShard: { chance: 0.6987, amount: 5 }
    };

    /**
     * @private
     * @readonly
     */
    static LEGENDARY_PULL_ODDS = {
        mythic: { chance: 0.0109 },
        mythicShard: { chance: 0.1419, amount: 5 },
        legendary: { chance: 0.1663 },
        legendaryShard: { chance: 0.6809, amount: 5 }
    };

    /**
     * @private
     * @readonly
     */
    static MYTHIC_PULL_ODDS = {
        mythic: { chance: 0.1868 },
        mythicShard: { chance: 0.8132, amount: 5 }
    };

    /**
     * @private
     * @readonly
     */
    static ELEMENTAL_PULL_ODDS = {
        mythic: { chance: 0.0426 },
        legendary: { chance: 0.1663 },
        epic: { chance: 0.7911 }
    };

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Rare auroral badge", inputName: "rare", type: "NUMBER", essential: true },
            { name: "Epic auroral badge", inputName: "epic", type: "NUMBER", essential: true },
            { name: "Legendary auroral badge", inputName: "legendary", type: "NUMBER", essential: true },
            { name: "Mythic auroral badge", inputName: "mythic", type: "NUMBER", essential: true },
            { name: "Auroral elemental badge", inputName: "elemental", type: "NUMBER", essential: true },
            {
                name: "Current milestone sequence offset",
                inputName: "sequenceOffset",
                type: "SELECT",
                note: "The current offset in the sequence of milestones. Due to in-game limitations this might not be possible to accurately track.",
                baseText: "Select sequence offset",
                options: MaxRelicGachas.MILESTONE_SEQUENCE.map((name) => name.charAt(0).toUpperCase() + name.slice(1))
            },
            {
                name: "Current milestone progress",
                inputName: "milestoneOffset",
                type: "NUMBER",
                note: "The n in the n/5 milestone progress shown in the gacha.",
                noteGuide: "gachaCurrentMilestone.png",
                essential: true,
                max: MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT - 1
            },
            { name: "Dawnium", inputName: "dawnium", type: "NUMBER" },
            { name: "Luminium", inputName: "luminium", type: "NUMBER" }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ rare, epic, legendary, mythic, elemental, sequenceOffset, milestoneOffset, dawnium, luminium }) {
        // Calculate how much is leftover after the initial pulls
        const leftovers = {
            epic: epic % MaxRelicGachas.BADGES_PER_PULL,
            legendary: legendary % MaxRelicGachas.BADGES_PER_PULL,
            mythic: mythic % MaxRelicGachas.BADGES_PER_PULL,
            elemental: elemental % MaxRelicGachas.BADGES_PER_PULL
        };
        // Calculate the initial amount of pulls per rarity
        const pulls = {
            rare: this.calculateGachaPulls(rare + this.calculateMaxBought(dawnium, luminium, MaxRelicGachas)),
            epic: this.calculateGachaPulls(epic),
            legendary: this.calculateGachaPulls(legendary),
            mythic: this.calculateGachaPulls(mythic),
            elemental: this.calculateGachaPulls(elemental)
        };
        const originalSequenceOffset = sequenceOffset;
        const previousSequenceOffset = (MaxRelicGachas.MILESTONE_SEQUENCE.length + sequenceOffset - 1) % MaxRelicGachas.MILESTONE_SEQUENCE.length;
        // Calculate the initial heap of points accumulated from pulls
        const initialPoints = Object.entries(pulls).reduce((acc, [rarity, pulls]) => acc + MaxRelicGachas.POINTS_PER_PULL[rarity] * pulls, 0);

        for (
            let milestones = this.calculateMilestones(initialPoints, milestoneOffset, MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT),
            points = previousSequenceOffset * MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT + milestoneOffset + initialPoints,
            totalMilestones = this.calculateMilestones(points, 0, MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT);
            milestones > 0;
            milestones--,
            sequenceOffset = (sequenceOffset + 1) % MaxRelicGachas.MILESTONE_SEQUENCE.length
        ) {
            const rarity = MaxRelicGachas.MILESTONE_SEQUENCE[sequenceOffset];
            leftovers[rarity] += MaxRelicGachas.BADGES_PER_MILESTONE;

            // If no new pulls are available, continue to processing the next milestone
            if (leftovers[rarity] < MaxRelicGachas.BADGES_PER_PULL) {
                continue;
            }

            points += MaxRelicGachas.POINTS_PER_PULL[rarity];
            leftovers[rarity] -= MaxRelicGachas.BADGES_PER_PULL;
            pulls[rarity]++;

            // Check if a new milestone was unlocked
            if (this.calculateMilestones(points, 0, MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT) > totalMilestones, MaxRelicGachas.GACHA_MILESTONE_REQUIREMENT) {
                totalMilestones++;
                milestones++;
            }
        }

        /**
         * @type {[string, string|Banner][]}
         */
        const results = [
            [ "Rare Relic", { pulls: pulls.rare, estimatedDrops: new Map([
                [ "Legendary relics", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.legendary) ],
                [ "Legendary shards", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.legendaryShard) ],
                [ "Epic relics", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.epic) ],
                [ "Epic shards", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.epicShard) ],
                [ "Rare relics", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.rare) ],
                [ "Rare shards", this.calculateWithChance(pulls.rare, MaxRelicGachas.RARE_PULL_ODDS.rareShard) ],
            ]) } ],
            [ "Epic Relic", { pulls: pulls.epic, estimatedDrops: new Map([
                [ "Mythic relics", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.mythic) ],
                [ "Mythic shards", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.mythicShard) ],
                [ "Legendary relics", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.legendary) ],
                [ "Legendary shards", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.legendaryShard) ],
                [ "Epic relics", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.epic) ],
                [ "Epic shards", this.calculateWithChance(pulls.epic, MaxRelicGachas.EPIC_PULL_ODDS.epicShard) ]
            ]) } ],
            [ "Legendary Relic", { pulls: pulls.legendary, estimatedDrops: new Map([
                [ "Mythic relics", this.calculateWithChance(pulls.legendary, MaxRelicGachas.LEGENDARY_PULL_ODDS.mythic) ],
                [ "Mythic shards", this.calculateWithChance(pulls.legendary, MaxRelicGachas.LEGENDARY_PULL_ODDS.mythicShard) ],
                [ "Legendary relics", this.calculateWithChance(pulls.legendary, MaxRelicGachas.LEGENDARY_PULL_ODDS.legendary) ],
                [ "Legendary shards", this.calculateWithChance(pulls.legendary, MaxRelicGachas.LEGENDARY_PULL_ODDS.legendaryShard) ]
            ]) } ],
            [ "Mythic Relic", { pulls: pulls.mythic, estimatedDrops: new Map([
                [ "Mythic relics", this.calculateWithChance(pulls.mythic, MaxRelicGachas.MYTHIC_PULL_ODDS.mythic) ],
                [ "Mythic shards", this.calculateWithChance(pulls.mythic, MaxRelicGachas.MYTHIC_PULL_ODDS.mythicShard) ]
            ]) } ],
            [ "Elemental Relic", { pulls: pulls.elemental, estimatedDrops: new Map([
                [ "Mythic relics", this.calculateWithChance(pulls.elemental, MaxRelicGachas.ELEMENTAL_PULL_ODDS.mythic) ],
                [ "Legendary relics", this.calculateWithChance(pulls.elemental, MaxRelicGachas.ELEMENTAL_PULL_ODDS.legendary) ],
                [ "Epic relics", this.calculateWithChance(pulls.elemental, MaxRelicGachas.ELEMENTAL_PULL_ODDS.epic) ]
            ]) } ]
        ];

        if (this.isSequenceOffsetUnreliable(originalSequenceOffset)) {
            results.push([ "Warning", "The milestone offset is possibly wrong, ask the devs to not round milestones if you want accurate results." ]);
        }

        return {
            note: "Estimations do not take the current pity states into account.",
            results: new Map(results)
        };
    }

    /**
     * @private
     * @param {number} badges
     * @returns {number}
     */
    calculateGachaPulls(badges) {
        return Math.floor(badges / MaxRelicGachas.BADGES_PER_PULL);
    }

    /**
     * @param {number} offset
     * @returns {boolean}
     */
    isSequenceOffsetUnreliable(offset) {
        return MaxRelicGachas.MILESTONE_SEQUENCE.length - 5 > offset;
    }
};