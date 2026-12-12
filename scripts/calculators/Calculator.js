/// @ts-check
/// <reference path="../index.d.ts" />

export class Calculator {

    /**
     * @protected
     * @readonly
     */
    static MILESTONE_REQUIREMENT = 50;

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
     * @returns {Map<string, number|string>}
     */
    calculate(inputs) {
        throw new Error("Unimplemented");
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
     * @param {number} totalPulls 
     * @param {number} chance
     * @param {number} pity 
     * @param {number} exclusivePullsSince 
     */
    calculateDropsWithPity(totalPulls, chance, pity, exclusivePullsSince) {
        if (totalPulls == 0) return 0;

        const pullsUntilPity = pity - exclusivePullsSince;

        if (totalPulls < pullsUntilPity) return totalPulls * chance;

        const firstSemiPity = (pullsUntilPity - 1) * chance + 1;
        const remainingPullsAfterPity = totalPulls - pullsUntilPity;
        const pityHits = Math.floor(remainingPullsAfterPity / pity);
        const leftoverPulls = remainingPullsAfterPity % pity;
        const pullsWithPity = pityHits * ((pity - 1) * chance + 1);

        return Math.floor(firstSemiPity + pullsWithPity + leftoverPulls * chance);
    }
}