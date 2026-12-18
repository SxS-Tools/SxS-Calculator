/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class PlayerIDInfo extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Player ID Info";

    /**
     * @private
     * @readonly
     */
    static SERVERS = new Map([
        [ "70", "Global" ],
        [ "41", "SEA" ]
    ]);

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Player ID", inputName: "playerId", type: "NUMBER", note: "Can be found in the profile banner.", noteGuide: "playerID.png", essential: true }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ playerId }) {
        const info = /^(?<region>\d{2})(?<nexus>\d{3})(?<server>\d{2})(?<player>\d{5})$/.exec(playerId.toString());

        if (info?.groups) {
            /**
             * @type {[string, number|string][]}
             */
            const result = [
                [ "Region", PlayerIDInfo.SERVERS.get(info.groups.region) ?? "Unknown" ],
                [ "Nexus", parseInt(info.groups.nexus) ],
                [ "Server", parseInt(info.groups.server) ],
                [ "Player", parseInt(info.groups.player) ]
            ];

            return { results: new Map(result) };
        } else {
            return {
                results: new Map([
                    [ "Incorrect ID", playerId ]
                ])
            };
        }
    }
}