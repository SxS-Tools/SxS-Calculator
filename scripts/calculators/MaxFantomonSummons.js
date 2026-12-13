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
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Bond Trinkets", inputName: "trinkets", type: "NUMBER", essential: true },
            { name: "Milestone Offset", inputName: "milestoneOffset", type: "NUMBER", essential: true },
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

        return {
            results: new Map([
                [ "Bond Trinkets", totalTrinkets ],
                [ "Total Milestones", totalMilestones ]
            ])
        };
    }
}