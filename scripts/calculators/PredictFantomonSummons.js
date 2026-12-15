/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "./Calculator.js";

export class PredictFantomonSummons extends Calculator {

    /**
     * @public
     * @readonly
     */
    static NAME = "Predict Fantomon Summons";

    /**
     * @private
     * @readonly
     */
    static PULL_ODDS = {
        legendaryFantomon: {
            chance: 0.008,
            pity: 80,
            priority: 1
        },
        legendaryShard: 0.15,
        summonCrystal: {
            chance: 0.042,
            pity: 10,
            priority: 1
        },
        epicFantomon: {
            chance: 0.05,
            pity: 30,
            priority: 2,
            alternatives: [
                {
                    item: "legendaryFantomon",
                    chance: 0.19
                }
            ]
        },
        epicShard: 0.09,
        epicAptitudeMaterial: 0.16,
        rareAptitudeMaterial: 0.5
    };

    /**
     * @public
     * @return {Input[]}
     */
    getInputs() {
        return [
            { name: "Summons", inputName: "summons", type: "NUMBER", essential: true },
            {
                name: "Pulls Since Last Legendary Fantomon",
                inputName: "legendaryFantomonOffset",
                type: "NUMBER",
                note: "Exclusive so do not include the pull with the drop.",
                max: PredictFantomonSummons.PULL_ODDS.legendaryFantomon.pity - 1
            },
            {
                name: "Pulls Since Last Summon Crystal",
                inputName: "summonCrystalOffset",
                type: "NUMBER",
                note: "Exclusive so do not include the pull with the drop.",
                max: PredictFantomonSummons.PULL_ODDS.summonCrystal.pity - 1
            },
            {
                name: "Pulls Since Last Epic Fantomon",
                inputName: "epicFantomonOffset",
                type: "NUMBER",
                note: "Exclusive so do not include the pull with the drop.",
                max: PredictFantomonSummons.PULL_ODDS.epicFantomon.pity - 1
            }
        ];
    }

    /**
     * @public
     * @param {Record<string, number>} inputs
     * @returns {Result}
     */
    calculate({ summons, legendaryFantomonOffset, summonCrystalOffset, epicFantomonOffset }) {
        const drops = this.calculateEstimatedDrops(summons, {
            legendaryFantomon: {
                sinceLast: legendaryFantomonOffset,
                odds: PredictFantomonSummons.PULL_ODDS.legendaryFantomon
            },
            legendaryShard: PredictFantomonSummons.PULL_ODDS.legendaryShard,
            summonCrystal: {
                sinceLast: summonCrystalOffset,
                odds: PredictFantomonSummons.PULL_ODDS.summonCrystal
            },
            epicFantomon: {
                sinceLast: epicFantomonOffset,
                odds: PredictFantomonSummons.PULL_ODDS.epicFantomon
            },
            epicShard: PredictFantomonSummons.PULL_ODDS.epicShard,
            epicAptitudeMaterial: PredictFantomonSummons.PULL_ODDS.epicAptitudeMaterial,
            rareAptitudeMaterial: PredictFantomonSummons.PULL_ODDS.rareAptitudeMaterial
        });

        return {
            note: "All results are rounded so the number of predictions may not sum up to the input.",
            results: new Map([
                [ "Predicted Legendary Fantomons", drops.legendaryFantomon ],
                [ "Predicted Legendary Shards", drops.legendaryShard ],
                [ "Predicted Summon Crystals", drops.summonCrystal ],
                [ "Predicted Epic Fantomons", drops.epicFantomon ],
                [ "Predicted Epic Shards", drops.epicShard ],
                [ "Predicted Epic Aptitude Materials", drops.epicAptitudeMaterial ],
                [ "Predicted Rare Aptitude Materials", drops.rareAptitudeMaterial ]
            ])
        };
    }
}