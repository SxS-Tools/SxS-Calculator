/// @ts-check
/// <reference path="../index.d.ts" />

import { toLocale } from "../locale.js";

export class DropList {

    /**
     * @public
     * @readonly
     * @type {HTMLDivElement}
     */
    element;

    /**
     * @param {Banner|Map<string, string|number>} list
     * @param {boolean} useLocale
     * @param {string} name
     */
    constructor(list, useLocale, name = "") {
        const isBanner = "pulls" in list;
        const results = isBanner ? list.estimatedDrops : list
        const title = isBanner && name ? `
            <div class="banner-title flex">
                <h2>${name} Banner</h2>
                <h3>${useLocale ? toLocale(list.pulls) : list.pulls} Pulls</h3>
            </div>
        ` : "";

        this.element = document.createElement("div");
        this.element.innerHTML = `
            ${title}
            <table class="banner-table">
                ${isBanner ? "<tr><th>Item</th><th>Estimated Amount</th></tr>" : ""}
                ${Array.from(results.entries())
                    .map(([ item, amount ]) => `<tr><td>${item}</td><td>${useLocale ? toLocale(amount) : amount}</td></tr>`)
                    .join("")}
            </table>
        `;

        this.element.classList.add("banner");
    }
}