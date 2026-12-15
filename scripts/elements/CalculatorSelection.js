/// @ts-check
/// <reference path="../index.d.ts" />

import { Calculator } from "../calculators/Calculator.js";
import { CalculatorForm } from "./CalculatorForm.js";

export class CalculatorSelection {

    /**
     * @private
     * @readonly
     */
    static CALCULATOR_QUERY_KEY = "calculator";

    /**
     * @public
     * @readonly
     * @type {HTMLSelectElement}
     */
    element;

    /**
     * @private
     * @readonly
     * @type {CalculatorForm}
     */
    form;

    /**
     * @private
     * @readonly
     * @type {Map<string, Calculator>}
     */
    calculators;

    /**
     * @param {HTMLSelectElement} selection
     * @param {CalculatorType[]} calculators
     * @param {CalculatorForm} form
     */
    constructor(selection, calculators, form) {
        this.element = selection;
        this.form = form;
        this.calculators = new Map(calculators.map((calculator) => [
            this.standardizeCalculatorName(calculator.NAME),
            new calculator()
        ]));

        this.element.appendChild(this.createBaseOption());
        this.element.addEventListener("change", this.onChange.bind(this, true));
        calculators.forEach((calculator) => this.element.appendChild(this.createCalculatorOption(calculator)));
        this.swapUsingUrl();
    }

    /**
     * @public
     * @returns {void}
     */
    swapUsingUrl() {
        const calculator = new URLSearchParams(location.search).get(CalculatorSelection.CALCULATOR_QUERY_KEY);

        if (calculator == this.element.value) return;
        
        this.element.value = calculator ?? "";

        if (calculator && this.calculators.has(calculator)) {
            this.onChange(false);
        } else {
            this.form.setCalculator(null);
        }
    }

    /**
     * @private
     * @param {boolean} isPush
     * @returns {void}
     */
    onChange(isPush) {
        const params = new URLSearchParams(location.search);
        const calculator = this.calculators.get(this.element.value);

        if (isPush && params.get(CalculatorSelection.CALCULATOR_QUERY_KEY) != this.element.value) {
            params.set(CalculatorSelection.CALCULATOR_QUERY_KEY, this.element.value);
            history.pushState({}, "", "?" + params.toString());
        }

        if (calculator) {
            this.form.setCalculator(calculator);
        }
    }

    /**
     * @private
     * @returns {HTMLOptionElement}
     */
    createBaseOption() {
        const option = document.createElement("option");

        option.label = "Select Calculator";
        option.value = "";
        option.selected = true;
        option.disabled = true;

        return option;
    }

    /**
     * @private
     * @param {CalculatorType} calculator
     * @returns {HTMLOptionElement}
     */
    createCalculatorOption(calculator) {
        const option = document.createElement("option");

        option.label = calculator.NAME;
        option.value = this.standardizeCalculatorName(calculator.NAME);

        return option;
    }

    /**
     * @private
     * @param {string} name
     * @returns {string}
     */
    standardizeCalculatorName(name) {
        return name.toLowerCase()
            .split(" ")
            .join("-");
    }
}