/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class MaxFantomonSummons extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Max Summons";

    /**
     * @public
     * @readonly
     */
    static COST = 100;

    /**
     * @private
     * @readonly
     */
    static SUMMON_CRYSTAL_CHANCE = 0.042;

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Bond Trinkets", inputName: "trinkets", type: "NUMBER", essential: true },
            { name: "Milestone Offset", inputName: "milestoneOffset", type: "NUMBER", essential: true },
            { name: "Pulls Since Last Summon Crystal", inputName: "summonCrystalOffset", type: "NUMBER", note: "Exclusive so do not include the pull with the drop.", max: 9 },
            { name: "Dawnium", inputName: "dawnium", type: "NUMBER" },
            { name: "Luminium", inputName: "luminium", type: "NUMBER" }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Map<string, number|string>}
     */
    calculate({ trinkets, milestoneOffset, summonCrystalOffset, dawnium, luminium }) {
        const totalTrinkets = trinkets + this.calculateMaxBought(dawnium, luminium, MaxFantomonSummons);
        const totalMilestones = this.calculateMilestones(totalTrinkets, milestoneOffset);
        const estimatedSummonCrystals = this.calculateDropsWithPity(totalTrinkets, MaxFantomonSummons.SUMMON_CRYSTAL_CHANCE, 10, summonCrystalOffset);

        return new Map([
            [ "Bond Trinkets", totalTrinkets ],
            [ "Total Milestones", totalMilestones ],
            [ "Estimated Summon Crystals", estimatedSummonCrystals ]
        ]);
    }
}