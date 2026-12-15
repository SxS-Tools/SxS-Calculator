/// @ts-check
/// <reference path="../index.d.ts" />

import { Tooltip } from "./Tooltip.js";

export class CalculatorInput {

    /**
     * @public
     * @readonly
     * @type {HTMLDivElement}
     */
    element;

    /**
     * @param {Input} input
     */
    constructor(input) {
        this.element = document.createElement("div");

        this.element.classList.add("calculator-input");
        this.element.appendChild(this.createLabel(input));
        this.element.appendChild(this.createInput(input));
    }

    /**
     * @private
     * @param {Input} input
     * @return {HTMLSpanElement}
     */
    createLabel(input) {
        const labelWrapper = document.createElement("span");
        const label = document.createElement("label");
        const note = input.note;

        label.innerText = input.name;
        label.htmlFor = input.inputName;

        if (input.essential) {
            label.classList.add("essential");
        }

        if (note) {
            const id = input.inputName + "-tooltip";

            label.classList.add("has-tooltip");
            new Tooltip(id, note).apply(label, labelWrapper);
        }

        labelWrapper.classList.add("calculator-input-label");
        labelWrapper.appendChild(label);

        return labelWrapper;
    }

    /**
     * @private
     * @param {Input} input
     * @return {HTMLInputElement}
     */
    createInput(input) {
        const element = document.createElement("input");

        element.id = element.name = input.inputName;

        if (input.type == "NUMBER") {
            element.type = "number";
            element.min = (input.min ?? 0).toString();
            element.value = history.state?.[input.inputName] ?? element.min;
            element.max = input.max?.toString() ?? "";
        } else {
            element.type = "checkbox";
            element.checked = history.state?.[input.inputName] ?? input.default ?? false;
        }

        element.addEventListener("input", () => history.replaceState({
            ...history.state,
            [input.inputName]: element.type == "checkbox" ? element.value != "on" : element.value
        }, "", location.search));
        element.addEventListener("focusin", () => {
            if (element.value == element.min) element.value = ""
        });
        element.addEventListener("focusout", () => {
            if (!element.value) element.value = element.min;
        });

        return element;
    }
}