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
            { name: "Bond Trinkets", inputName: "trinkets", type: "NUMBER" },
            { name: "Milestone Offset", inputName: "milestoneOffset", type: "NUMBER" },
            { name: "Dawnium", inputName: "dawnium", type: "NUMBER" },
            { name: "Luminium", inputName: "luminium", type: "NUMBER" }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Map<string, number|string>}
     */
    calculate({ trinkets, milestoneOffset, dawnium, luminium }) {
        const totalTrinkets = trinkets + this.calculateMaxBought(dawnium, luminium, MaxFantomonSummons);
        const totalMilestones = this.calculateMilestones(totalTrinkets, milestoneOffset);
        // TODO: This has a pitty so compute with pitty
        const estimatedSummonCrystals = Math.floor(totalTrinkets * MaxFantomonSummons.SUMMON_CRYSTAL_CHANCE);

        return new Map([
            [ "Bond Trinkets", totalTrinkets ],
            [ "Total Milestones", totalMilestones ],
            [ "Estimated Summon Crystals", estimatedSummonCrystals ]
        ]);
    }
}