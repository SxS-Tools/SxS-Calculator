/// @ts-check
/// <reference path="../index.d.ts" />

import { Tooltip } from "./Tooltip.js";
import { DropList } from "./DropList.js";
import { CalculatorInput } from "./CalculatorInput.js";
import { Calculator } from "../calculators/Calculator.js";

export class CalculatorForm {

    /**
     * @public
     * @readonly
     * @type {HTMLElement}
     */
    element;

    /**
     * @private
     * @readonly
     * @type {HTMLDivElement}
     */
    resultContent;

    /**
     * @private
     * @readonly
     * @type {HTMLInputElement}
     */
    localesCheckbox;

    /**
     * @private
     * @type {Calculator?}
     */
    calculator;

    /**
     * @param {HTMLFormElement} form
     * @param {HTMLDivElement} resultContent
     * @param {HTMLInputElement} localesCheckbox
     */
    constructor(form, resultContent, localesCheckbox) {
        this.element = form;
        this.resultContent = resultContent;
        this.localesCheckbox = localesCheckbox;

        this.element.addEventListener("submit", this.onSubmit.bind(this));
    }

    /**
     * @public
     * @param {Calculator?} calculator
     * @returns {void}
     */
    setCalculator(calculator) {
        this.calculator = calculator;
        this.element.innerHTML = "";

        Tooltip.removeAllToolTips();
        this.resultContent.parentElement?.classList.add("hidden");

        if (this.calculator) {
            this.calculator.getInputs().forEach((input) => this.element.appendChild(new CalculatorInput(input).element));
            this.element.appendChild(this.createSubmitButton());
        } else {
            this.element.innerHTML = "<h2>Please select a calculation</h2>";
        }
    }

    /**
     * @public
     * @param {Event} event
     * @returns {void}
     */
    onSubmit(event) {
        event.preventDefault();

        if (!this.calculator) return;

        /**
         * @type {DropList[]}
         */
        const banners = [];
        /**
         * @type {Map<string, string|number>}
         */
        const remainingItems = new Map();
        const calculatorResult = this.collectResult(this.calculator);
        const results = Array.from(calculatorResult.results.entries());
        this.resultContent.innerHTML = calculatorResult.note ? `<small>${calculatorResult.note}</small>` : "";

        results.forEach(([ name, value ]) => {
            if (typeof value == "object") {
                banners.push(new DropList(value, this.localesCheckbox.checked, name));
            } else {
                remainingItems.set(name, value);
            }
        });

        if (remainingItems.size) {
            this.resultContent.appendChild(new DropList(remainingItems, this.localesCheckbox.checked).element);
        }

        banners.forEach((banner) => this.resultContent.appendChild(banner.element));
        this.resultContent.parentElement?.classList.remove("hidden");
    }

    /**
     * @private
     * @param {Calculator} calculator
     * @returns {Result}
     */
    collectResult(calculator) {
        return calculator.calculate(Object.fromEntries(Array.from(this.element.getElementsByClassName("calculator-input-field"))
            .filter((input) => !("type" in input) || input.type != "submit")
            .map((input) => {
                if (input instanceof HTMLInputElement) {
                    return [ input.id, input.type == "checkbox" ? +input.checked : parseInt(input.value) ];
                } else if (input instanceof HTMLSelectElement) {
                    return [ input.id, input.value == "-1" ? 0 : parseInt(input.value) ];
                } else {
                    return [ input.id, "Unknown" ];
                }
            })));
    }

    /**
     * @private
     * @returns {HTMLDivElement}
     */
    createSubmitButton() {
        const submitWrapper = document.createElement("div");
        const submit = document.createElement("input");
        submit.type = "submit";
        submit.value = "Calculate";

        submitWrapper.classList.add("calculator-submit");
        submitWrapper.appendChild(submit);

        return submitWrapper;
    }
}