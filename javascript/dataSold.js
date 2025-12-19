
const steps = [
    {
        title: "1) You use an app",
        desc:
            "When you use an app or website, you generate more than just the information you type in. Your device may produce identifiers (e.g., advertising ID), timestamps, clicks, scrolling behaviour, search terms, and sometimes location data. Even if the app is free, it can still be ‘paid for’ through data collection. This is often done through built-in analytics and advertising tools that record what you do in the app and send those events to third parties.",
        lottiePath: "../images/student.json",
        loop: true
    },
    {
        title: "2) Data brokers make deals with companies",
        desc:
            "Data brokers sit in the middle of the data economy. They collect or buy data from many sources (apps, websites, loyalty cards, tracking pixels, public records, and marketing partners), then combine it to build profiles about people. These profiles can include basic demographics and also inferred traits (for example, likely interests, spending patterns, or ‘risk’ categories). Companies then pay for access to these profiles or ‘audience segments’ so they can target certain groups. The deal is rarely visible to the person being profiled, which raises transparency and consent concerns.",
        lottiePath: "../images/Business.json",
        loop: true
    },
    {
        title: "3) Buyers use the data",
        desc:
            "After a deal is made, the data is used in real decision-making. Advertisers use it to target personalised ads and measure whether ads worked. Insurers, lenders, and other organisations may use similar data to estimate risk, set prices, or decide what offers someone sees. Even when the data is not labelled with a name, it can still be linked back to a person through identifiers or combined datasets. This is why brokered data can affect people’s opportunities and experiences without them ever directly interacting with the broker.",
        lottiePath: "../images/ai_data.json",
        loop: true
    }
];



const titleEl = document.getElementById("stepTitle");
const descEl = document.getElementById("stepDesc");
const dotsEl = document.getElementById("progressDots");
const countEl = document.getElementById("stepCount");

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const layerA = document.getElementById("lottieA");
const layerB = document.getElementById("lottieB");

let index = 0;
let activeLayerKey = "A"; 
let animA = null;
let animB = null;

function makeDots() {
    dotsEl.innerHTML = "";
    for (let i = 0; i < steps.length; i++) {
        const d = document.createElement("div");
        d.className = "progress-dot" + (i === index ? " active" : "");
        d.title = `Step ${i + 1}`;
        d.addEventListener("click", () => goTo(i));
        dotsEl.appendChild(d);
    }
}

function setButtons() {
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === steps.length - 1;
    countEl.textContent = `${index + 1} / ${steps.length}`;
}

function setCopy() {
    titleEl.textContent = steps[index].title;
    descEl.textContent = steps[index].desc;

    [...dotsEl.children].forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

function destroyAnim(key) {
    if (key === "A" && animA) {
        animA.destroy();
        animA = null;
        layerA.innerHTML = "";
    }
    if (key === "B" && animB) {
        animB.destroy();
        animB = null;
        layerB.innerHTML = "";
    }
}

function loadLottieInto(layer, path, loop) {
    layer.innerHTML = "";
    const anim = lottie.loadAnimation({
        container: layer,
        renderer: "svg",
        loop: !!loop,
        autoplay: true,
        path
    });

    anim.addEventListener("data_failed", () => {
        console.error("Lottie failed to load:", path);
        titleEl.textContent = "Couldn’t load the animation";
        descEl.textContent =
            "Check the JSON filename and path. If the filename has spaces, it must use %20 in the URL.";
    });

    return anim;
}

function crossfadeTo(step) {
    const incomingKey = activeLayerKey === "A" ? "B" : "A";
    const outgoingKey = activeLayerKey;

    const incomingLayer = incomingKey === "A" ? layerA : layerB;
    const outgoingLayer = outgoingKey === "A" ? layerA : layerB;


    destroyAnim(incomingKey);

    const anim = loadLottieInto(incomingLayer, step.lottiePath, step.loop);

    if (incomingKey === "A") animA = anim;
    else animB = anim;

    anim.addEventListener("DOMLoaded", () => {
        incomingLayer.classList.add("is-visible");
        outgoingLayer.classList.remove("is-visible");

        incomingLayer.setAttribute("aria-hidden", "false");
        outgoingLayer.setAttribute("aria-hidden", "true");

        activeLayerKey = incomingKey;


        window.setTimeout(() => destroyAnim(outgoingKey), 350);
    });
}

function render() {
    makeDots();
    setButtons();
    setCopy();

    destroyAnim("A");
    destroyAnim("B");
    activeLayerKey = "A";
    layerA.classList.add("is-visible");
    layerB.classList.remove("is-visible");
    layerA.setAttribute("aria-hidden", "false");
    layerB.setAttribute("aria-hidden", "true");

    animA = loadLottieInto(layerA, steps[index].lottiePath, steps[index].loop);
}

function goTo(i) {
    if (i < 0 || i >= steps.length || i === index) return;
    index = i;
    setButtons();
    setCopy();
    crossfadeTo(steps[index]);
}

function next() {
    if (index >= steps.length - 1) return;
    goTo(index + 1);
}

function prev() {
    if (index <= 0) return;
    goTo(index - 1);
}

prevBtn.addEventListener("click", prev);
nextBtn.addEventListener("click", next);

window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    if (e.key === "ArrowLeft") prev();
});

render();
