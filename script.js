// 1. Array of 10 Philosophically Complex Paragraphs
const paragraphs = [
    "The quintessential, almost ethereal, nature of the philosophical conundrum—specifically, the dichotomy between existential dread and the pursuit of eudaimonia—presents a daunting challenge to modern intellectual thought. It is, according to the renowned, albeit idiosyncratic, professor, a 'subtle, yet profoundly disquieting,' paradox.",
    "Furthermore, one cannot ignore the underlying, almost imperceptible, nuances: the intricate, convoluted, and often contradictory, facets of human consciousness. To conclude: Is it possible to find true tranquility in an inherently chaotic, or rather, fundamentally, unstructured, universe?",
    "In the realm of advanced technological integration, the omnipresent, yet frequently underestimated, influence of algorithmic governance necessitates a rigorous, if not entirely exhaustive, critique of digital autonomy. Such systems, while ostensibly efficient, often harbor latent, profoundly systemic, biases that subvert traditional notions of equitable distribution.",
    "The historical narrative, viewed through a revisionist, or perhaps, strictly post-structuralist, lens, reveals a tapestry of fragmented, often marginalized, perspectives that defy a singular, monolithic, interpretation. History is, in essence, a palimpsest: a layered, perpetually shifting, record of human ambition and subsequent, inevitable, folly.",
    "Love, in its most transcendental, or even, arguably, metaphysical, manifestation, functions as a powerful, albeit occasionally destructive, catalyst for personal metamorphosis. It is a state of being that is simultaneously, and quite perplexibly, both a liberating sanctuary and a restrictive, emotionally taxing, labyrinth of the soul.",
    "The astrophysical phenomena—specifically, the enigmatic, and utterly captivating, nature of event horizons—challenge the very foundations of our empirical, and quite limited, understanding of space-time. These gravitational anomalies represent a boundary where the known, and the unknown, collide in a spectacular, yet terrifying, silence.",
    "Socio-economic stratification, exacerbated by the relentless, and often unchecked, momentum of globalized capital, creates a precarious, highly volatile, environment for the disenfranchised. It remains an unresolved, profoundly urgent, question: Can social cohesion persist in a landscape of such staggering, and increasingly visible, disparity?",
    "The architectural elegance of the Gothic cathedral—with its soaring, intricately carved, buttresses and luminous, stained-glass, apertures—seeks to evoke a sense of the divine, or at least, the sublime. It stands as a physical, deeply resonant, testament to the human desire for permanence in an ephemeral, and ultimately, decaying, world.",
    "Metacognitive processes, which involve the deliberate, and often arduous, monitoring of one's own cognitive states, are essential for achieving a refined, intellectually disciplined, worldview. Without such introspection, the mind remains susceptible to superficial, and frequently erroneous, heuristics that distort our perception of objective reality.",
    "Environmental stewardship, in an era of rapid, and potentially irreversible, climatic alteration, demands a radical, if not entirely revolutionary, shift in our collective, and often shortsighted, industrial paradigms. The fragility of the biosphere is, unfortunately, a stark, and increasingly undeniable, reality that we ignore at our own peril."
];

let timer;
let timeLeft;
let isRunning = false;
let currentParaIndex = -1;
let currentParagraph = "";

// Initialize the first paragraph when the page loads
window.onload = () => {
    changeParagraph();
};

function changeParagraph() {
    const displayEl = document.getElementById('display-text');
    let newIndex;
    
    // Pick a random paragraph that is different from the current one
    do {
        newIndex = Math.floor(Math.random() * paragraphs.length);
    } while (newIndex === currentParaIndex);
    
    currentParaIndex = newIndex;
    currentParagraph = paragraphs[currentParaIndex];

    // Render the text into spans
    displayEl.innerHTML = "";
    currentParagraph.split('').forEach(char => {
        const span = document.createElement('span');
        span.innerText = char;
        displayEl.appendChild(span);
    });
}

function startTest() {
    const inputEl = document.getElementById('typing-input');
    const duration = parseInt(document.getElementById('duration-select').value);

    // Hide result page if it's open
    document.getElementById('result-page').classList.add('hidden');
    
    // Reset and focus input
    inputEl.disabled = false;
    inputEl.value = "";
    inputEl.focus();

    // Pick a new paragraph for this run
    changeParagraph();

    // Reset stats
    timeLeft = duration;
    isRunning = false;
    clearInterval(timer);
    
    document.getElementById('time').innerText = "00:" + timeLeft;
    document.getElementById('wpm').innerText = "0";
    document.getElementById('accuracy').innerText = "100%";
    document.getElementById('errors').innerText = "0";

    inputEl.oninput = () => {
        if (!isRunning) {
            isRunning = true;
            timer = setInterval(updateTimer, 1000);
        }
        processOverlay();
    };
}

function resetAndChange() {
    // Stop timer and reset UI
    clearInterval(timer);
    isRunning = false;
    const inputEl = document.getElementById('typing-input');
    inputEl.value = "";
    inputEl.disabled = true;
    
    document.getElementById('time').innerText = "00:60";
    document.getElementById('wpm').innerText = "0";
    document.getElementById('accuracy').innerText = "100%";
    document.getElementById('errors').innerText = "0";
    document.getElementById('result-page').classList.add('hidden');
    
    // Change to a new paragraph immediately on Reset
    changeParagraph();
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        document.getElementById('time').innerText = "00:" + (timeLeft < 10 ? '0' : '') + timeLeft;
        calculateWPM();
    } else {
        showResults();
    }
}

function processOverlay() {
    const typedVal = document.getElementById('typing-input').value.split('');
    const spans = document.getElementById('display-text').querySelectorAll('span');
    let errors = 0;

    spans.forEach((span, i) => {
        const char = typedVal[i];
        if (char == null) {
            span.className = "";
        } else if (char === span.innerText) {
            span.className = "correct";
        } else {
            span.className = "incorrect";
            errors++;
        }
    });

    document.getElementById('errors').innerText = errors;
    let acc = typedVal.length > 0 ? Math.round(((typedVal.length - errors) / typedVal.length) * 100) : 100;
    document.getElementById('accuracy').innerText = acc + "%";
}

function calculateWPM() {
    const typedLength = document.getElementById('typing-input').value.length;
    const initialTime = parseInt(document.getElementById('duration-select').value);
    const timePassed = (initialTime - timeLeft) / 60;
    if (timePassed > 0) {
        let wpm = Math.round((typedLength / 5) / timePassed);
        document.getElementById('wpm').innerText = wpm;
    }
}

function showResults() {
    clearInterval(timer);
    document.getElementById('typing-input').disabled = true;
    
    document.getElementById('final-wpm').innerText = document.getElementById('wpm').innerText;
    document.getElementById('final-acc').innerText = document.getElementById('accuracy').innerText;
    document.getElementById('final-err').innerText = document.getElementById('errors').innerText;
    
    document.getElementById('result-page').classList.remove('hidden');
}