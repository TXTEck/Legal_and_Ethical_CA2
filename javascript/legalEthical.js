const ISSUE_DATA = {

    transparency: {
        title: "Transparency & Indirect Collection",
        summary:
            "A major GDPR tension is that data brokers often obtain data indirectly, while individuals may never be informed that profiling or resale is happening.",
        lawBullets: [
            "GDPR Articles 13–14 require people to be informed when their data is collected directly or indirectly (including purpose and recipients).",
            "If broker data comes via partners, the original notice must still be clear about onward sharing and categories of recipients.",
            "If individuals cannot realistically discover who holds their data, exercising access/erasure rights becomes impractical (Articles 15–17)."
        ],
        ethicsBullets: [
            "People can’t make meaningful choices when data trading happens invisibly in the background.",
            "Hidden sharing reduces trust and shifts power entirely to organisations.",
            "Even if a notice exists, it may be too vague or complex to be genuinely understood."
        ],
        refs: [
            "Irish DPC – Right to be informed (Arts 13–14)",
            "FTC (2014) Data Brokers report",
            "US Senate (2013) Review of data broker industry"
        ]
    },

    lawfulBasis: {
        title: "Lawful Basis & Consent",
        summary:
            "Data broker ecosystems often rely on ‘legitimate interests’ or bundled consent, which can fail if processing is unexpected, opaque, or too broad.",
        lawBullets: [
            "GDPR Article 6 requires a valid lawful basis (consent or legitimate interests are common claims in ad-tech/broker chains).",
            "Legitimate interests requires a balancing test; if the impact on individuals is high or unexpected, the basis may fail.",
            "Consent must be informed and freely given—‘take it or leave it’ or unclear consent flows risk being invalid."
        ],
        ethicsBullets: [
            "Consent becomes a ‘checkbox ritual’ when users can’t understand the ecosystem.",
            "People often feel forced to accept tracking to use essential services.",
            "A legal basis should reflect fairness, not just what is easiest for organisations."
        ],
        refs: [
            "EDPB – Strategic priorities mentioning data brokers & legitimate interests",
            "EDPB/CNIL – Ad-tech enforcement (Criteo summary)",
            "FTC (2014) Data Brokers report"
        ]
    },

    purposeMin: {
        title: "Purpose Limitation & Minimisation",
        summary:
            "Broker models encourage ‘collect now, reuse later’. GDPR expects specific purposes and only necessary data—yet data is often repurposed and enriched.",
        lawBullets: [
            "Article 5(1)(b) purpose limitation: data collected for one reason should not be repurposed incompatibly.",
            "Article 5(1)(c) minimisation: collect only what is necessary (always-on location and cross-site tracking can be excessive).",
            "Long retention and continuous enrichment can conflict with storage limitation (Article 5(1)(e))."
        ],
        ethicsBullets: [
            "Function creep turns small data points into detailed dossiers over time.",
            "Extra collection increases breach risk and surveillance pressure.",
            "People lose control when data is used in contexts they never expected."
        ],
        refs: [
            "GAO (2013) Information Resellers report",
            "Research: GDPR collisions with covert data trade",
            "FTC (2014) Data Brokers report"
        ]
    },


    profiling: {
        title: "Profiling & Inference",
        summary:
            "Data brokers create segments and inferred traits. Even if it’s ‘not your name’, profiles can still affect what you see and what opportunities you get.",
        lawBullets: [
            "Profiling can trigger Article 22 concerns when automated processing produces significant effects (especially for offers/pricing/eligibility).",
            "Inferred sensitive traits can raise Article 9 risks if they effectively reveal special category data.",
            "People must be able to access and challenge data (Articles 15–16) if profiles are used."
        ],
        ethicsBullets: [
            "Inferences can be wrong but still lead to exclusion or manipulation.",
            "Sensitive traits can be inferred without consent (health, vulnerability, political leaning).",
            "Profiling can amplify bias and discrimination across different groups."
        ],
        refs: [
            "Irish DPC – Profiling / automated decision-making (Art 22)",
            "FTC (2014) on audience segments",
            "Academic discussions on data brokers in society"
        ]
    },

    accuracy: {
        title: "Accuracy & Contestability",
        summary:
            "Broker profiles can contain errors or misleading labels, but individuals may not know the profile exists or how to correct it.",
        lawBullets: [
            "Article 5(1)(d) accuracy: personal data should be accurate and kept up to date where necessary.",
            "Individuals have rights to access and rectification (Articles 15–16), but broker opacity can block real use of these rights.",
            "If decisions rely on inaccurate profiles, fairness and accountability issues arise."
        ],
        ethicsBullets: [
            "Wrong labels can cause unfair treatment (pricing, offers, ‘risk’ categories).",
            "People may be harmed without any clear route to challenge the data.",
            "The burden often shifts to the individual to ‘prove’ the system is wrong."
        ],
        refs: [
            "Lageson (2023) – inaccurate records/data broker harms",
            "US Senate (2013) broker industry review",
            "FTC (2014) Data Brokers report"
        ]
    },

    security: {
        title: "Security & Breach Harm",
        summary:
            "Aggregated datasets are valuable targets. A breach can expose sensitive details and enable fraud, harassment, or physical safety risks.",
        lawBullets: [
            "GDPR Article 32 requires appropriate security measures (risk-based).",
            "Data minimisation/retention matter because less stored data reduces breach impact (Article 5 principles).",
            "Breach notification duties can apply (Articles 33–34) depending on severity and risk."
        ],
        ethicsBullets: [
            "The harm of a breach is real-world: scams, stalking, discrimination, identity fraud.",
            "Collecting massive datasets increases the impact if anything goes wrong.",
            "Security is part of respecting people—not just a technical afterthought."
        ],
        refs: [
            "GAO (2013) on risks of information resellers",
            "FTC (2014) Data Brokers report",
            "EU regulator enforcement patterns in ad-tech/data ecosystems"
        ]
    }
};

const issueButtons = document.querySelectorAll(".issue-card");
const toggleButtons = document.querySelectorAll(".toggle-btn");

const panelTitle = document.getElementById("panelTitle");
const panelSummary = document.getElementById("panelSummary");
const pointsTitle = document.getElementById("pointsTitle");
const panelBullets = document.getElementById("panelBullets");

let currentIssueKey = "transparency";
let currentView = "law";

function setActiveIssueButton(key) {
    issueButtons.forEach(btn => btn.classList.toggle("is-active", btn.dataset.issue === key));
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
    const data = ISSUE_DATA[currentIssueKey];
    if (!data) return;

    panelTitle.textContent = data.title;
    panelSummary.textContent = data.summary;

    const bulletSet = currentView === "law" ? data.lawBullets : data.ethicsBullets;
    pointsTitle.textContent = currentView === "law"
        ? "How this conflicts with GDPR"
        : "Why this is ethically problematic";

    renderList(panelBullets, bulletSet);
    renderRefs(data.refs);
}

issueButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentIssueKey = btn.dataset.issue;
        setActiveIssueButton(currentIssueKey);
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

setActiveIssueButton(currentIssueKey);
setActiveToggle(currentView);
renderPanel();
