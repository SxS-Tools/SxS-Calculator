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
     * @returns {number}
     */
    calculateMilestones(total, offset = 0) {
        return this.calculateMax(total, offset, Calculator.MILESTONE_REQUIREMENT);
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
}