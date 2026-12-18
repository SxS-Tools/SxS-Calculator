/// @ts-check
/// <reference path="./index.d.ts" />

import { toLocale } from "./locale.js";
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
const localeCheckbox = document.getElementById("locales");

if (
    !form ||
    !(form instanceof HTMLFormElement) ||
    !selection ||
    !(selection instanceof HTMLSelectElement) ||
    !resultContent ||
    !(resultContent instanceof HTMLDivElement) ||
    !localeCheckbox ||
    !(localeCheckbox instanceof HTMLInputElement)
) throw new Error("Missing Nodes");

const calculatorForm = new CalculatorForm(form, resultContent, localeCheckbox);
const calculatorSelection = new CalculatorSelection(selection, calculators, calculatorForm);

window.addEventListener("popstate", () => calculatorSelection.swapUsingUrl());
window.addEventListener("keydown", (event) => {
    if (event.key.toLowerCase() == "enter") calculatorForm.onSubmit(event);
});
localeCheckbox.checked = localStorage.getItem("locale") == "1";
localeCheckbox.addEventListener("input", () => {
    localStorage.setItem("locale", localeCheckbox.checked ? "1" : "0");

    Array.from(resultContent.getElementsByTagName("h3"))
        .filter((title) => /^\d[\d,.]*? Pulls$/.test(title.innerText))
        .forEach((title) => {
            const numberValue = Number(title.innerText.split(" ")[0].replace(/,/g, ""));

            if (!isNaN(numberValue)) {
                title.innerText = `${localeCheckbox.checked ? toLocale(numberValue) : numberValue.toString()} Pulls`;
            }
        });

    Array.from(resultContent.getElementsByTagName("tr"))
        .forEach((row) => {
            const numberValue = Number(row.children[1]?.innerHTML.replace(/,/g, ""));

            if (!isNaN(numberValue)) {
                row.children[1].innerHTML = localeCheckbox.checked ? toLocale(numberValue) : numberValue.toString();
            }
        });
});