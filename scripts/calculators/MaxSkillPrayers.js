/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class MaxSkillPrayers extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Max Skill Prayers";

    /**
     * @public
     * @readonly
     */
    static COST = 100;

    /**
     * @private
     * @readonly
     */
    static SHARDS_PER_VOUCHER = 30;

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Stellatie", inputName: "stellatie", type: "NUMBER", essential: true },
            { name: "Stellatie Milestone Offset", inputName: "stellatieOffset", type: "NUMBER", essential: true },
            { name: "Covenite", inputName: "covenite", type: "NUMBER", essential: true },
            { name: "Covenite Milestone Offset", inputName: "coveniteOffset", type: "NUMBER", essential: true },
            { name: "Skill Shard Vouchers", inputName: "skillShardVouchers", type: "NUMBER", essential: true },
            { name: "Dawnium", inputName: "dawnium", type: "NUMBER" },
            { name: "Luminium", inputName: "luminium", type: "NUMBER" }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ stellatie, stellatieOffset, covenite, coveniteOffset, skillShardVouchers, dawnium, luminium }) {
        const totalStellatie = stellatie + this.calculateMaxBought(dawnium, luminium, MaxSkillPrayers);
        const totalCovenite = covenite + this.calculateMilestones(totalStellatie, stellatieOffset);
        const totalVouchers = skillShardVouchers + this.calculateMilestones(totalCovenite, coveniteOffset);
        const totalShards = totalVouchers * MaxSkillPrayers.SHARDS_PER_VOUCHER;

        return {
            results: new Map([
                [ "Stellatie", totalStellatie ],
                [ "Covenite", totalCovenite ],
                [ "Skill Shard Vouchers", totalVouchers ],
                [ "Shards", totalShards ]
            ])
        };
    }
}