/// @ts-check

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
     * @type {(event: Event) => void}
     */
    addHandler;

    /**
     * @private
     * @readonly
     * @type {(event: Event) => void}
     */
    removeHandler;

    /**
     * @private
     * @type {HTMLElement?}
     */
    element;

    /**
     * @param {string} id 
     * @param {string} innerHTML 
     */
    constructor(id, innerHTML) {
        this.tooltip = document.createElement("span");
        this.tooltip.id = id;
        this.tooltip.innerHTML = innerHTML;
        this.addHandler = ((event) => {
            event.preventDefault();
            event.stopPropagation();
            this.add();
        }).bind(this);
        this.removeHandler = (() => this.remove()).bind(this);

        this.tooltip.classList.add("tooltip");
    }

    /**
     * @public
     * @param {HTMLElement} element
     * @returns {void}
     */
    apply(element) {
        this.unapply();

        this.element = element;

        // Mobile or PC
        /// @ts-ignore
        if ("userAgentData" in navigator ? navigator.userAgentData.mobile : /iphone|ipad|ipod|android|blackberry|iemobile|opera mini/i.test(navigator.userAgent)) {
            this.element.addEventListener("click", this.addHandler);
            document.addEventListener("click", this.removeHandler);
        } else {
            this.element.addEventListener("mouseover", this.addHandler);
            this.element.addEventListener("mouseleave", this.removeHandler);
        }
        
    }

    /**
     * @public
     * @returns {void}
     */
    unapply() {
        if (this.element) {
            this.element.removeEventListener("mouseover", this.addHandler);
            this.element.removeEventListener("mouseleave", this.removeHandler);
            this.element.removeEventListener("click", this.addHandler);
            document.removeEventListener("click", this.removeHandler);
        }
    }

    /**
     * @private
     * @returns {void}
     */
    add() {
        const existing = document.querySelector(".tooltip");

        if (existing) {
            existing.remove();

            if (existing.id == this.tooltip.id) return;
        }

        this.element?.appendChild(this.tooltip);
    }

    /**
     * @private
     * @returns {void}
     */
    remove() {
        if (this.tooltip.parentElement) this.tooltip.remove();
    }
}