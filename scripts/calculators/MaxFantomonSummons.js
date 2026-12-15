/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class MaxFantomonSummons extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Max Fantomon Summons";

    /**
     * @public
     * @readonly
     */
    static COST = 100;

    /**
     * @private
     * @readonly
     */
    static PULL_ODDS = {
        legendaryFantomon: { chance: 0.0196 },
        legendaryShard: { chance: 0.1327, amount: 3 },
        summonCrystal: { chance: 0.1204 },
        epicFantomon: { chance: 0.0637 },
        epicShard: { chance: 0.0796, amount: 3 },
        epicAptitudeMaterial: { chance: 0.1416 },
        rareAptitudeMaterial: { chance: 0.4424, amount: 3 },
    };

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Bond trinkets", inputName: "trinkets", type: "NUMBER", essential: true },
            { name: "Milestone offset", inputName: "milestoneOffset", type: "NUMBER", essential: true },
            { name: "Dawnium", inputName: "dawnium", type: "NUMBER" },
            { name: "Luminium", inputName: "luminium", type: "NUMBER" }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ trinkets, milestoneOffset, dawnium, luminium }) {
        const totalTrinkets = trinkets + this.calculateMaxBought(dawnium, luminium, MaxFantomonSummons);
        const totalMilestones = this.calculateMilestones(totalTrinkets, milestoneOffset);
        /**
         * @type {[string, number|Banner][]}
         */
        const results = [
            [ "Fantomon Summon", { pulls: totalTrinkets, estimatedDrops: new Map([
                [ "Legendary fantomons", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.legendaryFantomon) ],
                [ "Legendary shards", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.legendaryShard) ],
                [ "Summon crystals", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.summonCrystal) ],
                [ "Epic fantomons", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.epicFantomon) ],
                [ "Epic shards", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.epicShard) ],
                [ "Epic aptitude materials", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.epicAptitudeMaterial) ],
                [ "Rare aptitude materials", this.calculateWithChance(totalTrinkets, MaxFantomonSummons.PULL_ODDS.rareAptitudeMaterial) ]
            ]) } ],
            [ "Total milestones", totalMilestones ]
        ];

        return {
            note: "Estimations do not take the current pity states into account.",
            results: new Map(results)
        };
    }
}