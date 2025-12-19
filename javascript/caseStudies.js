const CASES = {
    criteo: {
        title: "CNIL v Criteo",
        summary:
            "A major EU ad-tech enforcement example involving personalised advertising and failures around transparency, consent conditions, and data subject rights.",
        legal: {
            what: [
                "Criteo was involved in large-scale personalised advertising processing.",
                "Regulators examined how individuals were informed and how consent/rights were handled across the ecosystem."
            ],
            issues: [
                "Consent conditions and the ability to demonstrate valid consent (GDPR Art. 7).",
                "Transparency/information obligations (Arts. 12–13).",
                "Handling of data subject rights such as access (Art. 15) and erasure/withdrawal where relevant.",
                "Governance issues around roles and responsibilities in the advertising chain (e.g., joint controllership expectations)."
            ],
            outcome: [
                "A €40 million fine and corrective expectations to improve compliance."
            ],
            why: [
                "It signalled that ‘everyone does it’ is not a defence: large ecosystems must still meet GDPR requirements.",
                "It drew attention because ad-tech impacts huge numbers of people through tracking and profiling."
            ]
        },
        ethical: {
            what: [
                "Users experience tracking as ‘invisible’: ads feel personalised without clear explanation of why.",
                "The scale of profiling can influence what people see, which offers they get, and how they are treated online."
            ],
            issues: [
                "Consent becomes meaningless if the ecosystem is too complex for users to understand.",
                "Profiling creates power imbalance: companies know far more about users than users know about them.",
                "Even non-sensitive behaviours can be combined to infer sensitive traits or vulnerabilities."
            ],
            outcome: [
                "Public trust decreases when people learn how much tracking occurs behind the scenes.",
                "Ethical criticism focuses on manipulation, surveillance-like effects, and loss of autonomy."
            ],
            why: [
                "It became high-profile because it represents the real-life effects of data trading beyond ‘just ads’.",
                "It shows how ‘data broker style’ sharing can exist in ad-tech supply chains even without a single named ‘broker’."
            ]
        }
    },

    iab: {
        title: "Belgian DPA v IAB Europe (Transparency & Consent Framework)",
        summary:
            "A widely discussed decision about the consent framework used across the advertising industry to store and transmit user preferences.",
        legal: {
            what: [
                "The case focused on the Transparency & Consent Framework (TCF) used across many ad-tech participants.",
                "Regulators assessed whether the framework and its data (e.g., consent strings) supported GDPR compliance."
            ],
            issues: [
                "Legal basis and consent quality (Arts. 6–7) in a multi-party ecosystem.",
                "Transparency obligations when many parties rely on the same consent signal (Arts. 12–14).",
                "Accountability and governance: who is responsible when consent signals are reused downstream?"
            ],
            outcome: [
                "Enforcement action included a fine and a compliance order requiring corrective measures."
            ],
            why: [
                "It caused major attention because it impacts a shared infrastructure used across the EU advertising ecosystem.",
                "It shows GDPR problems can be structural — not just one company making one mistake."
            ]
        },
        ethical: {
            what: [
                "Users often see a ‘consent banner’ but don’t understand the number of companies involved.",
                "A single click can enable broad downstream processing that feels disproportionate."
            ],
            issues: [
                "Consent can be pressured or manipulated through interface design (dark patterns).",
                "Responsibility becomes blurred in a long chain: it’s unclear who to challenge or complain to.",
                "People may feel forced to accept tracking to access content, reducing genuine choice."
            ],
            outcome: [
                "The public debate intensified about whether current consent banners deliver real control.",
                "Ethically, the framework is criticised for turning privacy choices into a formality rather than meaningful consent."
            ],
            why: [
                "It’s an example of ‘system-level’ harm: one standard can shape privacy outcomes for millions.",
                "It links directly to the broker-like sharing problem: consent signals get reused and repackaged across parties."
            ]
        }
    },

    bisnode: {
        title: "UODO v Bisnode (Article 14 transparency)",
        summary:
            "An early landmark GDPR case involving indirect collection and the duty to inform individuals when data is obtained from third-party sources.",
        legal: {
            what: [
                "Bisnode processed personal data obtained indirectly (e.g., from registers/third-party sources).",
                "The regulator focused on whether people were properly informed under GDPR transparency duties."
            ],
            issues: [
                "Failure to meet the information obligation for indirectly obtained data (GDPR Art. 14).",
                "Transparency and fairness principle concerns (Art. 5(1)(a)).",
                "If people aren’t informed, they can’t realistically exercise rights like access/rectification (Arts. 15–16)."
            ],
            outcome: [
                "A significant fine and strong regulatory message about compliance with Article 14 duties."
            ],
            why: [
                "It drew attention because it highlighted the ‘invisible’ nature of broker-style data collection.",
                "It set an early enforcement tone: indirect collection still triggers transparency requirements."
            ]
        },
        ethical: {
            what: [
                "People can have detailed data held about them by companies they’ve never interacted with.",
                "This creates a feeling of surveillance and loss of control over personal identity."
            ],
            issues: [
                "The burden shifts to individuals to discover who holds their data and to request corrections.",
                "Data collected from ‘public’ sources can still be invasive when aggregated and enriched.",
                "Hidden profiling can affect opportunities or treatment without a person even knowing why."
            ],
            outcome: [
                "Public concern grows when people discover their data can be reused beyond its original context.",
                "Ethically, aggregation turns ‘small bits’ into powerful dossiers."
            ],
            why: [
                "It’s a clear example of data broker logic conflicting with fairness and transparency expectations.",
                "It helps explain why ‘publicly available’ does not automatically mean ‘ethically acceptable’."
            ]
        }
    }
};

// DOM
const caseButtons = document.querySelectorAll(".case-card");
const toggleButtons = document.querySelectorAll(".toggle-btn");

const panelTitle = document.getElementById("panelTitle");
const panelSummary = document.getElementById("panelSummary");
const panelWhat = document.getElementById("panelWhat");
const issuesTitle = document.getElementById("issuesTitle");
const panelIssues = document.getElementById("panelIssues");
const panelOutcome = document.getElementById("panelOutcome");
const panelWhy = document.getElementById("panelWhy");

// State
let currentCaseKey = "criteo";
let currentView = "legal";

function setActiveCaseButton(key) {
    caseButtons.forEach(btn => btn.classList.toggle("is-active", btn.dataset.case === key));
}

function setActiveToggle(view) {
    toggleButtons.forEach(btn => {
        const active = btn.dataset.view === view;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", active ? "true" : "false");
    });
}

function renderList(listEl, items) {
    listEl.innerHTML = "";
    items.forEach(text => {
        const li = document.createElement("li");
        li.textContent = text;
        listEl.appendChild(li);
    });
}

function renderPanel() {
    const c = CASES[currentCaseKey];
    if (!c) return;

    panelTitle.textContent = c.title;
    panelSummary.textContent = c.summary;

    const viewData = c[currentView];

    issuesTitle.textContent = currentView === "legal"
        ? "GDPR issues highlighted"
        : "Ethical problems highlighted";

    renderList(panelWhat, viewData.what);
    renderList(panelIssues, viewData.issues);
    renderList(panelOutcome, viewData.outcome);
    renderList(panelWhy, viewData.why);
}

caseButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentCaseKey = btn.dataset.case;
        setActiveCaseButton(currentCaseKey);
        renderPanel();
    });
});

toggleButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentView = btn.dataset.view;
        setActiveToggle(currentView);
        renderPanel();
    });
});

setActiveCaseButton(currentCaseKey);
setActiveToggle(currentView);
renderPanel();
