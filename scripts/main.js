/// @ts-check
/// <reference path="./index.d.ts" />

import { PlayerIDInfo } from "./calculators/PlayerIDInfo.js";
import { HoursToMaxXP } from "./calculators/HoursToMaxXP.js";
import { CalculatorForm } from "./elements/CalculatorForm.js";
import { XPRequirement } from "./calculators/XPRequirement.js";
import { MaxRelicGachas } from "./calculators/MaxRelicGachas.js";
import { MaxSkillPrayers } from "./calculators/MaxSkillPrayers.js";
import { CalculatorSelection } from "./elements/CalculatorSelection.js";
import { MaxFantomonSummons } from "./calculators/MaxFantomonSummons.js";

/**
 * @type {CalculatorType[]}
 */
const calculators = [
    PlayerIDInfo,
    HoursToMaxXP,
    XPRequirement,
    MaxRelicGachas,
    MaxSkillPrayers,
    MaxFantomonSummons
];
const form = document.getElementById("calculator-form");
const selection = document.getElementById("calculator-selection");
const resultContent = document.getElementById("calculator-result-content");

if (
    !form ||
    !(form instanceof HTMLFormElement) ||
    !selection ||
    !(selection instanceof HTMLSelectElement) ||
    !resultContent ||
    !(resultContent instanceof HTMLDivElement)
) throw new Error("Missing Nodes");

const calculatorForm = new CalculatorForm(form, resultContent);
const calculatorSelection = new CalculatorSelection(selection, calculators, calculatorForm);

window.addEventListener("popstate", () => calculatorSelection.swapUsingUrl());
window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() == "enter") calculatorForm.onSubmit(event);
})