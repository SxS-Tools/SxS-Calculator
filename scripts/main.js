/// @ts-check
/// <reference path="./index.d.ts" />

import { Calculator } from "./calculators/Calculator.js";
import { PlayerIDInfo } from "./calculators/PlayerIDInfo.js";
import { HoursToMaxXP } from "./calculators/HoursToMaxXP.js";
import { MaxRelicGacha } from "./calculators/MaxRelicGacha.js";
import { MaxSkillPrayers } from "./calculators/MaxSkillPrayers.js";
import { MaxFantomonSummons } from "./calculators/MaxFantomonSummons.js";

/**
 * @type {{ readonly NAME: string, new(): Calculator }[]}
 */
const calculators = [
    PlayerIDInfo,
    HoursToMaxXP,
    MaxRelicGacha,
    MaxSkillPrayers,
    MaxFantomonSummons
];
const calculatorInstances = new Map(calculators.map((calculator) => [ calculator.NAME, new calculator() ]));
const form = document.getElementById("calculator-form");
const selection = document.getElementById("calculator-selection");
const result = document.getElementById("calculator-result");
const resultText = document.getElementById("calculator-result-paragraph");

if (
    !form ||
    !(form instanceof HTMLFormElement) ||
    !selection ||
    !(selection instanceof HTMLSelectElement) ||
    !result ||
    !(result instanceof HTMLDivElement) ||
    !resultText ||
    !(resultText instanceof HTMLParagraphElement)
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
    div.className = "calculator-submit";
    submit.type = "submit";
    submit.value = "Calculate";
    result.className = "hidden";
    form.innerHTML = "";

    if (!calculator) return;

    calculator.getInputs().forEach((input) => form.appendChild(makeInput(input)));
    div.appendChild(submit);
    form.appendChild(div);
});
form.addEventListener("submit", (event) => {
    const calculator = calculatorInstances.get(selection.value);
    event.preventDefault();

    if (!calculator) return;

    result.className = "";
    resultText.innerHTML = Array.from(calculator.calculate(Object.fromEntries(Array.from(form.getElementsByTagName("input"))
        .filter((input) => input.type != "submit")
        .map((input) => [ input.name, input.type == "number" ? parseInt(input.value) : +input.checked ])))
        .entries())
        .map(([ label, value ]) => `<b>${label}:</b> ${value}`)
        .join("<br>");
});

/**
 * @param {Input} inputInfo
 * @returns {HTMLDivElement}
 */
function makeInput(inputInfo) {
    const div = document.createElement("div");
    const label = document.createElement("label");
    const input = document.createElement("input");
    const note = inputInfo.note;

    div.className = "calculator-input";
    label.innerText = inputInfo.name;
    label.htmlFor = inputInfo.inputName;
    input.id = input.name = inputInfo.inputName;

    if (note) {
        const id = inputInfo.inputName + "-tooltip";

        label.className = "has-tooltip";
        label.addEventListener("mouseover", () => addTooltip(id, label, note));
        label.addEventListener("mouseleave", () => removeTooltip());
        label.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            addTooltip(id, label, note);
        });
        document.addEventListener("click", () => removeTooltip());
    }

    if (inputInfo.type == "NUMBER") {
        input.type = "number";
        input.min = input.value = (inputInfo.min ?? 0).toString();
        input.max = inputInfo.max?.toString() ?? "";
    } else {
        input.type = "checkbox";
        input.checked = inputInfo.default ?? false;
    }

    div.appendChild(label);
    div.appendChild(input);
    input.addEventListener("focusin", () => {
        if (input.value == input.min) input.value = ""
    });
    input.addEventListener("focusout", () => {
        if (!input.value) input.value = input.min;
    })

    return div;
}

/**
 * @param {string} id
 * @param {HTMLLabelElement} label
 * @param {string} note
 * @returns {void}
 */
function addTooltip(id, label, note) {
    const existing = document.querySelector(".tooltip");

    if (existing) {
        if (existing.id == id) {
            existing.remove();
        }
        
        return;
    }

    const tooltip = document.createElement("span");

    tooltip.innerText = note;
    tooltip.id = id;
    tooltip.className = "tooltip";

    label.appendChild(tooltip);
}

/**
 * @returns {void}
 */
function removeTooltip() {
    document.querySelector(".tooltip")?.remove();
}