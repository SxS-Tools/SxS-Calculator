/// @ts-check
/// <reference path="./index.d.ts" />

import { Tooltip } from "./elements/Tooltip.js";
import { DropList } from "./elements/DropList.js";
import { Calculator } from "./calculators/Calculator.js";
import { PlayerIDInfo } from "./calculators/PlayerIDInfo.js";
import { HoursToMaxXP } from "./calculators/HoursToMaxXP.js";
import { MaxRelicGachas } from "./calculators/MaxRelicGachas.js";
import { MaxSkillPrayers } from "./calculators/MaxSkillPrayers.js";
import { MaxFantomonSummons } from "./calculators/MaxFantomonSummons.js";

/**
 * @type {{ readonly NAME: string, new(): Calculator }[]}
 */
const calculators = [
    PlayerIDInfo,
    HoursToMaxXP,
    MaxRelicGachas,
    MaxSkillPrayers,
    MaxFantomonSummons
];
const calculatorInstances = new Map(calculators.map((calculator) => [ calculator.NAME, new calculator() ]));
const form = document.getElementById("calculator-form");
const selection = document.getElementById("calculator-selection");
const result = document.getElementById("calculator-result");
const resultContent = document.getElementById("calculator-result-content");

if (
    !form ||
    !(form instanceof HTMLFormElement) ||
    !selection ||
    !(selection instanceof HTMLSelectElement) ||
    !result ||
    !(result instanceof HTMLDivElement) ||
    !resultContent ||
    !(resultContent instanceof HTMLDivElement)
) throw new Error("Missing Nodes");

const option = document.createElement("option");

option.selected = true;
option.disabled = true;
option.label = "Select Calculator";

selection.appendChild(option);
calculators.forEach((calculator) => {
    const option = document.createElement("option");
    option.label = option.value = calculator.NAME;

    selection.appendChild(option);
});
selection.addEventListener("change", () => {
    const calculator = calculatorInstances.get(selection.value);
    const div = document.createElement("div");
    const submit = document.createElement("input");
    submit.type = "submit";
    submit.value = "Calculate";

    if (!calculator) return;

    form.innerHTML = "";

    Tooltip.removeAllToolTips();
    result.classList.add("hidden");
    div.classList.add("calculator-submit");
    calculator.getInputs().forEach((input) => form.appendChild(makeInput(input)));
    div.appendChild(submit);
    form.appendChild(div);
});
form.addEventListener("submit", (event) => {
    const calculator = calculatorInstances.get(selection.value);
    event.preventDefault();

    if (!calculator) return;

    const calculatorResult = calculator.calculate(Object.fromEntries(Array.from(form.getElementsByTagName("input"))
        .filter((input) => input.type != "submit")
        .map((input) => [ input.name, input.type == "number" ? parseInt(input.value) : +input.checked ])));
    const results = Array.from(calculatorResult.results.entries());
    /**
     * @type {DropList[]}
     */
    const banners = [];
    /**
     * @type {Map<string, string|number>}
     */
    const remainingItems = new Map();
    resultContent.innerHTML = calculatorResult.note ? `<small>${calculatorResult.note}</small>` : "";

    results.forEach(([ name, value ]) => {
        if (typeof value == "object") {
            banners.push(new DropList(value, name));
        } else {
            remainingItems.set(name, value);
        }
    });

    resultContent.appendChild(new DropList(remainingItems).element);
    banners.forEach((banner) => resultContent.appendChild(banner.element));
    result.classList.remove("hidden");
    // resultText.innerHTML = Array.from(calculatorResult.results.entries())
    //     .filter(([ value ]) => )
    //     .map(([ label, value ]) => `<b>${label}:</b> ${value}`)
    //     .join("<br>") + note;
});

/**
 * @param {Input} inputInfo
 * @returns {HTMLDivElement}
 */
function makeInput(inputInfo) {
    const div = document.createElement("div");
    const span = document.createElement("span");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const note = inputInfo.note;

    label.innerText = inputInfo.name;
    label.htmlFor = inputInfo.inputName;
    input.id = input.name = inputInfo.inputName;

    if (inputInfo.essential) {
        label.classList.add("essential");
    }

    if (note) {
        const id = inputInfo.inputName + "-tooltip";

        label.classList.add("has-tooltip");
        new Tooltip(id, note).apply(label, span);
    }

    if (inputInfo.type == "NUMBER") {
        input.type = "number";
        input.min = input.value = (inputInfo.min ?? 0).toString();
        input.max = inputInfo.max?.toString() ?? "";
    } else {
        input.type = "checkbox";
        input.checked = inputInfo.default ?? false;
    }

    span.classList.add("calculator-input-label");
    div.classList.add("calculator-input");
    span.appendChild(label);
    div.appendChild(span);
    div.appendChild(input);
    input.addEventListener("focusin", () => {
        if (input.value == input.min) input.value = ""
    });
    input.addEventListener("focusout", () => {
        if (!input.value) input.value = input.min;
    })

    return div;
}