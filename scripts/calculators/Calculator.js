/// @ts-check
/// <reference path="../index.d.ts" />
/// <reference path="./gacha-simulation.d.ts" />

export class Calculator {

    /**
     * @protected
     * @readonly
     */
    static MILESTONE_REQUIREMENT = 50;

    /**
     * @protected
     * @readonly
     */
    static PRECISION = 2;

    /**
     * @public
     * @abstract
     * @return {Input[]}
     */
    getInputs() {
        throw new Error("Unimplemented");
    }

    /**
     * @public
     * @abstract
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate(inputs) {
        throw new Error("Unimplemented");
    }

    /**
     * @param {number} value
     * @returns {number}
     */
    normalizedRound(value) {
        const precisionFactor = Math.pow(10, Calculator.PRECISION);

        return Math.round(value * precisionFactor) / precisionFactor;
    }

    /**
     * @protected
     * @param {number} dawnium
     * @param {number} luminium
     * @param {{ readonly COST: number }} type
     * @returns {number}
     */
    calculateMaxBought(dawnium, luminium, type) {
        return this.calculateMax(dawnium, luminium, type.COST);
    }

    /**
     * @protected
     * @param {number} total
     * @param {number} offset
     * @param {number} requirement
     * @returns {number}
     */
    calculateMilestones(total, offset = 0, requirement = Calculator.MILESTONE_REQUIREMENT) {
        return this.calculateMax(total, offset, requirement);
    }

    /**
     * @protected
     * @param {number} owned
     * @param {number} extra
     * @param {number} cost
     * @returns {number}
     */
    calculateMax(owned, extra, cost) {
        return Math.floor((owned + extra) / cost);
    }

    /**
     * @protected
     * @param {number} rolls
     * @param {{ chance: number, amount?: number }} rate
     * @returns {number}
     */
    calculateWithChance(rolls, rate) {
        return Math.round(rolls * rate.chance) * (rate.amount ?? 1);
    }

    /**
     * TODO: The biggest issue is that anything with a base chance lower than pity always takes precedence.
     * I would somehow have to integrate the odds of hitting pity over a standard roll without affecting the base rates by
     * holding back standard rolls or introducing pities mid counting.
     * I give up on trying to fix this but feel free to give it a try while avoiding a monte carlo approach which is extremely heavy without caching.
     * @protected
     * @param {number} totalPulls
     * @param {Record<string, PityItem|number>} items
     * @returns {Record<string, number>}
     */
    calculateEstimatedDrops(totalPulls, items) {
        const entries = Object.entries(items);
        const results = Object.fromEntries(entries.map(([ name ]) => [ name, 0 ]));
        /**
         * @type {[string, PityItem][]}
         */
        /// @ts-ignore Ye good luck convincing this to TS check without the `as` keyword
        const pityEntries = entries.filter(([ _, item ]) => typeof item == "object");

        if (totalPulls <= 0) return results;

        if (pityEntries.some(([ _, item ]) => item.odds.alternatives?.some((alternative) => !(alternative.item in results)))) {
            throw new Error("Unknown item found in the alternatives pool.");
        }

        const rollBuildups = Object.fromEntries(entries.map(([ name, item ]) => [ name, {
            accumulated: 0,
            chance: typeof item == "object" ? item.odds.chance : item
        } ]));
        const pityBuildups = Object.fromEntries(pityEntries.map(([ name, item ]) => [ name, {
            pity: item.sinceLast,
            chanceTable: Object.fromEntries(item.odds.alternatives?.map((alternative) => [ alternative.item, 0 ]) ?? []),
            pityOdds: Math.pow(1 - item.odds.chance, item.odds.pity - 1),
            odds: item.odds
        } ]));

        for (let i = 0; i < totalPulls; i++) {
            results[this.simulatePull(rollBuildups, pityBuildups)]++;
        }

        return results;
    }

    /**
     * @private
     * @param {Record<string, RollBuildup>} rollBuildups
     * @param {Record<string, PityBuildup>} pityBuildups
     * @return {string}
     */
    simulatePull(rollBuildups, pityBuildups) {
        const rollEntries = Object.entries(rollBuildups);
        const pityEntries = Object.entries(pityBuildups);

        // Increase pity and accumulated odds
        pityEntries.forEach(([ _, buildup]) => buildup.pity++);
        rollEntries.forEach(([ _, buildup]) => buildup.accumulated += buildup.chance);

        const pity = pityEntries.filter(([ _, { pity, odds } ]) => pity >= odds.pity)
            .sort(([ _1, a ], [ _2, b ]) => a.odds.priority - b.odds.priority)[0];

        if (pity) return this.simulatePity(pity[0], pity[1], pityBuildups);

        const selectedItem = rollEntries.sort(([ _1, a ], [ _2, b ]) => b.accumulated - a.accumulated)[0][0];

        // Start resetting the selected item
        rollBuildups[selectedItem].accumulated--;

        if (selectedItem in pityBuildups) {
            pityBuildups[selectedItem].pity = 0;
        }

        return selectedItem;
    }

    /**
     * @param {string} selectedItem
     * @param {PityBuildup} pityBuildup
     * @param {Record<string, PityBuildup>} pityBuildups
     * @return {string}
     */
    simulatePity(selectedItem, pityBuildup, pityBuildups) {
        const alternatives = pityBuildup.odds.alternatives;

        if (alternatives?.length) {
            const firstSelectedItem = selectedItem;
            let accumulatedChance = 0;

            // Give all the alternative drops from the pity their respective chance
            for (const alternative of alternatives) {
                pityBuildup.chanceTable[alternative.item] += alternative.chance;
                accumulatedChance += alternative.chance;
            }

            // Add the remaining chance to the base item and then selected the item with the biggest chance
            pityBuildup.chanceTable[selectedItem] += 1 - accumulatedChance;
            selectedItem = Object.entries(pityBuildup.chanceTable)
                .sort(([ _1, a ], [ _2, b ]) => b - a)[0][0];

            // Start resetting after pity
            for (const item of new Set([ firstSelectedItem, selectedItem ])) {
                if (pityBuildups[item]) pityBuildups[item].pity = 0;
            }

            pityBuildup.chanceTable[selectedItem]--;
        }

        pityBuildup.pity = 0;

        return selectedItem;
    }
}