/** @odoo-module **/

import { ListRenderer } from "@web/views/list/list_renderer";
import { patch } from "@web/core/utils/patch";
import { jsonrpc } from "@web/core/network/rpc_service";
import { onMounted, onPatched, useRef } from "@odoo/owl";

patch(ListRenderer.prototype, {
    setup() {
        super.setup?.();
        this.rootRef = useRef("root");

        const applyWidths = async () => {
            const el = this.rootRef.el || this.el;
            if (!el) return;

            const model = this.props.list?.resModel || "default_model";

            let savedWidths = {};
            try {
                savedWidths = await jsonrpc("/column_widths/get", { model });
                console.log("Loaded widths from server:", savedWidths);
            } catch (err) {
                console.error("Failed to load widths:", err);
            }

            const ths = el.querySelectorAll("thead th");
            const bodyRows = el.querySelectorAll("tbody tr");

            ths.forEach((th, index) => {
                const width = savedWidths[index];
                if (width) {
                    th.style.width = width + "px";
                    bodyRows.forEach((row) => {
                        const cell = row.children[index];
                        if (cell) cell.style.width = width + "px";
                    });
                }
            });
        };

        onMounted(() => {
            applyWidths();
            this._setupResizers();
        });

        onPatched(() => {
            applyWidths(); // reapplies widths after re-render (e.g., filter, groupby)
        });

        this._setupResizers = () => {
            const el = this.rootRef.el || this.el;
            const ths = el.querySelectorAll("thead th");
            const bodyRows = el.querySelectorAll("tbody tr");
            const model = this.props.list?.resModel || "default_model";

            ths.forEach((th, index) => {
                if (th.querySelector(".column-resizer")) return; // prevent duplicates

                const resizer = document.createElement("div");
                resizer.classList.add("column-resizer");
                resizer.innerText = "↔";
                resizer.style.cssText = `
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 10px;
                    height: 100%;
                    cursor: col-resize;
                    user-select: none;
                `;
                th.style.position = "relative";
                th.appendChild(resizer);

                let startX, startWidth;

                resizer.addEventListener("mousedown", (e) => {
                    e.preventDefault();
                    startX = e.pageX;
                    startWidth = th.offsetWidth;

                    const onMouseMove = (eMove) => {
                        const newWidth = startWidth + (eMove.pageX - startX);
                        th.style.width = newWidth + "px";
                        bodyRows.forEach((row) => {
                            const cell = row.children[index];
                            if (cell) cell.style.width = newWidth + "px";
                        });
                    };

                    const onMouseUp = async () => {
                        document.removeEventListener("mousemove", onMouseMove);
                        document.removeEventListener("mouseup", onMouseUp);

                        const currentWidths = {};
                        ths.forEach((th, i) => {
                            currentWidths[i] = th.offsetWidth;
                        });

                        try {
                            await jsonrpc("/column_widths/set", {
                                model,
                                widths: currentWidths,
                            });
                            console.log("Saved widths:", currentWidths);
                        } catch (err) {
                            console.error("Save failed:", err);
                        }
                    };

                    document.addEventListener("mousemove", onMouseMove);
                    document.addEventListener("mouseup", onMouseUp);
                });
            });
        };
    },

    getRootRefName() {
        return "root";
    },
});
