/// @ts-check
/// <reference path="../index.d.ts" />

export class Tooltip {

    /**
     * @public
     * @returns {void}
     */
    static removeAllToolTips() {
        document.querySelectorAll(".tooltip").forEach((node) => node.remove());
    }

    /**
     * @private
     * @readonly
     * @type {HTMLSpanElement}
     */
    tooltip;

    /**
     * @private
     * @readonly
     * @type {(event: MouseEvent) => void}
     */
    addHandler;

    /**
     * @private
     * @readonly
     * @type {(event: MouseEvent) => void}
     */
    removeHandler;

    /**
     * @private
     * @type {HTMLElement?}
     */
    from;

    /**
     * @private
     * @type {HTMLElement?}
     */
    to;

    /**
     * @param {string} id
     * @param {TooltipInfo} info
     */
    constructor(id, info) {
        this.tooltip = document.createElement("span");
        this.tooltip.id = id;
        this.tooltip.innerHTML = info.note ?? "";
        this.addHandler = this.add.bind(this);
        this.removeHandler = this.remove.bind(this);

        if (info.noteGuide) {
            this.tooltip.appendChild(this.createPreview(info.noteGuide));
        }

        this.tooltip.classList.add("tooltip");
    }

    /**
     * @public
     * @param {HTMLElement} from
     * @param {HTMLElement} to
     * @returns {void}
     */
    apply(from, to) {
        this.unapply();

        this.from = from;
        this.to = to;

        // Mobile or PC
        /// @ts-ignore
        if ("userAgentData" in navigator ? navigator.userAgentData.mobile : /iphone|ipad|ipod|android|blackberry|iemobile|opera mini/i.test(navigator.userAgent)) {
            this.from.addEventListener("click", this.addHandler);
            document.addEventListener("click", this.removeHandler);
        } else {
            this.from.addEventListener("mouseover", this.addHandler);
            this.from.addEventListener("mouseleave", this.removeHandler);
        }
    }

    /**
     * @public
     * @returns {void}
     */
    unapply() {
        if (this.from) {
            this.from.removeEventListener("mouseover", this.addHandler);
            this.from.removeEventListener("mouseleave", this.removeHandler);
            this.from.removeEventListener("click", this.addHandler);
            document.removeEventListener("click", this.removeHandler);
        }
    }

    /**
     * @private
     * @param {MouseEvent} event
     * @returns {void}
     */
    add(event) {
        const existing = document.querySelector(".tooltip");

        event.preventDefault();
        event.stopPropagation();

        if (existing) {
            existing.remove();

            if (existing.id == this.tooltip.id && event.type == "click") return;
        }

        this.to?.appendChild(this.tooltip);
    }

    /**
     * @private
     * @param {MouseEvent} event
     * @returns {void}
     */
    remove(event) {
        // This event loves firing for no reason at all sometimes
        if (event.relatedTarget == this.from) return;

        if (this.tooltip.parentElement) this.tooltip.remove();
    }

    /**
     * @private
     * @param {string} imageName
     * @returns {HTMLImageElement}
     */
    createPreview(imageName) {
        const image = document.createElement("img");

        image.src = "resources/" + imageName;

        return image;
    }
}