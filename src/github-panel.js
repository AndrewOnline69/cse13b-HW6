class GitHubPanel extends HTMLElement {
    static get observedAttributes() {
        return ["mode"];
    }

    constructor() {
        super();
        this.attachShadow({ mode: "open" });

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: block;
                    color: inherit;
                }

                section {
                    background: var(--card-bg, transparent);
                    color: var(--text-color, inherit);
                    border: 1px solid var(--border-color, currentColor);
                    border-radius: 8px;
                    padding: 16px;
                }

                button {
                    font: inherit;
                    color: inherit;
                    background: transparent;
                    border: 1px solid currentColor;
                    border-radius: 5px;
                    padding: 8px 12px;
                    cursor: pointer;
                }

                button:focus-visible, a:focus-visible {
                    outline: 2px solid currentColor;
                    outline-offset: 4px;
                }

                a {
                    color: var(--link-color, inherit);
                }

                [hidden] {
                    display: none !important;
                }
            </style>

            <section aria-label="GitHub repository information">
                <h3>GitHub Repository Information</h3>

                <p id="status" role="status" aria-live="polite"></p>

                <div id="result" hidden>
                    <p><strong>Repository:</strong>
                        <span id="name"></span>
                    </p>

                    <p><strong>Primary Language:</strong>
                        <span id="language"></span>
                    </p>

                    <div id="details">
                        <p><strong>Last Code Push:</strong>
                            <span id="updated"></span>
                        </p>

                        <p><strong>Default Branch:</strong>
                            <span id="branch"></span>
                        </p>

                        <p><strong>Visibility:</strong>
                            <span id="visibility"></span>
                        </p>
                    </div>
                </div>

                <button type="button" id="refresh">
                    Refresh Data
                </button>

                <p>
                    <a href="https://github.com/AndrewOnline69/cse13b-HW6">
                        View Source Code on GitHub
                    </a>
                </p>
            </section>
        `;

        this.shadowRoot
            .getElementById("refresh")
            .addEventListener("click", () => this.loadData());
    }

    connectedCallback() {
        this.updateMode();
        this.loadData();
    }

    attributeChangedCallback() {
        this.updateMode();
    }

    updateMode() {
        const details = this.shadowRoot.getElementById("details");

        details.hidden = this.getAttribute("mode") === "compact";
    }

    async loadData() {
        if (this.loading) return;

        this.loading = true;

        const root = this.shadowRoot;
        const status = root.getElementById("status");
        const result = root.getElementById("result");
        const button = root.getElementById("refresh");

        status.textContent = "Loading repository information...";
        result.hidden = true;
        button.disabled = true;

        try {
            const response = await fetch(
                "https://api.github.com/repos/AndrewOnline69/cse13b-HW6",
                { cache: "no-store" }
            );

            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            const data = await response.json();

            root.getElementById("name").textContent =
                data.name;

            root.getElementById("language").textContent =
                data.language || "Not available";

            root.getElementById("updated").textContent =
                new Date(data.pushed_at).toLocaleDateString();

            root.getElementById("branch").textContent =
                data.default_branch;

            root.getElementById("visibility").textContent =
                data.visibility;

            result.hidden = false;
            status.textContent = "Repository information loaded.";
            button.textContent = "Refresh Data";

        } catch (error) {
            status.textContent =
                "Unable to load repository information. Please try again.";

            button.textContent = "Retry";

            console.error(error);

        } finally {
            this.loading = false;
            button.disabled = false;
        }
    }
}

customElements.define("github-panel", GitHubPanel);