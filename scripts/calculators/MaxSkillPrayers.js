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
     * @private
     * @readonly
     */
    static PULL_ODDS = {
        legendary: { chance: 0.0241 },
        epic: { chance: 0.079 },
        rare: { chance: 0.24 },
        shard: { chance: 0.6569, amount: 3 }
    };

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Stellatie", inputName: "stellatie", type: "NUMBER", essential: true },
            { name: "Standard banner milestone offset", inputName: "stellatieOffset", type: "NUMBER", essential: true },
            { name: "Covenite", inputName: "covenite", type: "NUMBER", essential: true },
            { name: "Premium banner milestone offset", inputName: "coveniteOffset", type: "NUMBER", essential: true },
            { name: "Skill shard vouchers", inputName: "skillShardVouchers", type: "NUMBER", essential: true },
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
        /**
         * @type {[string, number|Banner][]}
         */
        const results = [
            [ "Standard Skill", { pulls: totalStellatie, estimatedDrops: new Map([
                [ "Legendary skill", this.calculateWithChance(totalStellatie, MaxSkillPrayers.PULL_ODDS.legendary) ],
                [ "Epic skill", this.calculateWithChance(totalStellatie, MaxSkillPrayers.PULL_ODDS.epic) ],
                [ "Rare skill", this.calculateWithChance(totalStellatie, MaxSkillPrayers.PULL_ODDS.rare) ],
                [ "Shards", this.calculateWithChance(totalStellatie, MaxSkillPrayers.PULL_ODDS.shard) ],
            ]) } ],
            [ "Premium Skill", { pulls: totalCovenite, estimatedDrops: new Map([
                [ "Legendary skill", this.calculateWithChance(totalCovenite, MaxSkillPrayers.PULL_ODDS.legendary) ],
                [ "Epic skill", this.calculateWithChance(totalCovenite, MaxSkillPrayers.PULL_ODDS.epic) ],
                [ "Rare skill", this.calculateWithChance(totalCovenite, MaxSkillPrayers.PULL_ODDS.rare) ],
                [ "Shards", this.calculateWithChance(totalCovenite, MaxSkillPrayers.PULL_ODDS.shard) ],
            ]) } ],
            [ "Skill shard vouchers", totalVouchers ],
            [ "Voucher shards", totalShards ]
        ];

        return {
            note: "Estimations do not take the current pity states into account.",
            results: new Map(results)
        };
    }
}