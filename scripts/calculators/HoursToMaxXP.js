/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class HoursToMaxXP extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Hours To Max XP";

    /**
     * @private
     * @readonly
     */
    static DAILY_HOUR_SKIP = 2;

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "XP per hour", inputName: "xpPerHour", type: "NUMBER", note: "Use the EXP/Hr field", essential: true, min: 1 },
            { name: "Max XP", inputName: "maxXp", note: "Use the EXP Reserve field", type: "NUMBER", essential: true }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ xpPerHour, maxXp }) {
        // TODO: Take the current time of day into account since you can end up in a situation where *technically* you get an extra skip
        const totalHours = maxXp / xpPerHour;
        const totalHoursWithSpeedups = totalHours - Math.floor(totalHours / 24) * HoursToMaxXP.DAILY_HOUR_SKIP;

        return {
            results: new Map([
                [ "Total hours", this.normalizedRound(totalHours) ],
                [ "Total hours with speedups", this.normalizedRound(totalHoursWithSpeedups) ]
            ])
        };
    }
}