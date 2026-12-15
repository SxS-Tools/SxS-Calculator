/// @ts-check
/// <reference path="../index.d.ts" />

export class DropList {

    /**
     * @public
     * @readonly
     * @type {HTMLDivElement}
     */
    element;

    /**
     * @param {Banner|Map<string, string|number>} list
     * @param {string} name
     */
    constructor(list, name = "") {
        const isBanner = "pulls" in list;
        const results = isBanner ? list.estimatedDrops : list
        const title = isBanner && name ? `
            <div class="banner-title">
                <h2>${name} Banner</h2>
                <h3>${list.pulls} Pulls</h3>
            </div>
        ` : "";

        this.element = document.createElement("div");
        this.element.innerHTML = `
            ${title}
            <table class="banner-table">
                ${isBanner ? "<tr><th>Item</th><th>Estimated Amount</th></tr>" : ""}
                ${Array.from(results.entries())
                    .map(([ item, amount ]) => `<tr><td>${item}</td><td>${amount}</td></tr>`)
                    .join("")}
            </table>
        `;

        this.element.classList.add("banner");
    }
}