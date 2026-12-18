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

        this.element.classList.add("calculator-input", "flex-start");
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
            new Tooltip(id, input).apply(label, labelWrapper);
        }

        labelWrapper.classList.add("calculator-input-label");
        labelWrapper.appendChild(label);

        return labelWrapper;
    }

    /**
     * @private
     * @param {Input} input
     * @return {HTMLElement}
     */
    createInput(input) {
        const element = input.type == "SELECT" ? this.createSelectElement(input) : this.createInputElement(input);
        element.id = input.inputName;

        element.classList.add("calculator-input-field");

        return element;
    }

    /**
     * @param {Input & { type: "NUMBER" | "TOGGLE" }} input
     * @returns {HTMLInputElement}
     */
    createInputElement(input) {
        const element = document.createElement("input");

        element.id = input.inputName;

        if (input.type == "NUMBER") {
            element.type = "number";
            element.min = (input.min ?? 0).toString();
            element.value = history.state?.[input.inputName] ?? element.min;
            element.max = input.max?.toString() ?? "";

            element.addEventListener("focusin", () => {
                if (element.value == element.min) element.value = ""
            });
            element.addEventListener("focusout", () => {
                if (!element.value) element.value = element.min;
            });
        } else {
            element.type = "checkbox";
            element.checked = history.state?.[input.inputName] ?? input.checked ?? false;
        }

        element.addEventListener("input", () => history.replaceState({
            ...history.state,
            [input.inputName]: element.type == "checkbox" ? element.checked : element.value
        }, "", location.search));

        return element;
    }

    /**
     * @param {Input & { type: "SELECT" }} input
     * @returns {HTMLSelectElement}
     */
    createSelectElement(input) {
        const element = document.createElement("select");
        const baseOption = document.createElement("option");

        element.id = input.inputName;
        baseOption.selected = true;
        baseOption.disabled = true;
        baseOption.innerText = input.baseText;
        baseOption.value = "-1";

        element.appendChild(baseOption);
        input.options.forEach((option, index) => {
            const optionElement = document.createElement("option");

            optionElement.innerText = option;
            optionElement.value = index.toString();

            if (history.state?.[input.inputName] == index) {
                optionElement.selected = true;
            }

            element.appendChild(optionElement);
        });
        element.addEventListener("change", () => history.replaceState({
            ...history.state,
            [input.inputName]: element.value == "-1" ? undefined : parseInt(element.value)
        }, "", location.search));

        return element;
    }
}