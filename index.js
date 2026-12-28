// first version used bad method names, this is a better version using .mw-parser-output 


const pageTitle = document.title; 

const content = 
   document.querySelector('.mw-parser-output') ||
    document.querySelector('[itemprop="articleBody"]') || 
   document.querySelector("article") ||
   document.querySelector("main") ||
   document.querySelector('[role="main"]') ||
   document.querySelector(".post-content") ||
   document.querySelector(".entry-content") ||
   document.querySelector(".article-content") ||
document.querySelector(".markdown-body") ||
   document.querySelector(".docs-content");

const pageContent = content 
    ? content.innerText
    : document.body.innerText;

const initialReaderData = {
    title: pageTitle,
    content: pageContent,
    url: window.location.href
};

// display data 

console.log(initialReaderData);


// "universal" content detection 

const selectors = [
    "article",
    '[itemprop="articleBody"]',
    ".mw-parser-output",
    ".post-content",
    ".entry-content",
    ".article-content",
    ".markdown-body",
    ".docs-content",
    "main"
];

let bestElement = null; 
let bestScore = 0; 

selectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(element => {

        const text = element.innerText.trim();
        const paragraphs = element.querySelectorAll("p").length;
        const links = element.querySelectorAll("a");
        
        if (text.length < 250) return;
        
        const linkText = Array.from(links) 
           .reduce((total, link) => total + link.innerText.length, 0);

           const linkDensity = Math.min(linkText / text.length, 1);



           let score = text.length 
           + paragraphs * 180
           - (linkDensity * text.length * 0.5);

           if (element.tagName === "ARTICLE") score += 1000;

           if (element.matches('[itemprop="articleBody"]')) score += 2000;

           if (element.matches(".mw-parser-output")) score += 1500;

           if (element.tagName === "MAIN") score += 500;

           console.log(
            "Candidate:",
            selector,
            "Text length:", text.length,
            "Score", score,
           )
            
           if (score > bestScore) {
            bestScore = score;
            bestElement = element;
           }
    });
});



console.log("Best element found:", bestElement);


if (bestElement) {
    const paragraphs = Array.from(
        bestElement.querySelectorAll("p")
    );

    const usefulParagraphs = paragraphs.filter(paragraph => {
        const text = paragraph.innerText.trim();

        return text.length > 80;
    });
    console.log("Useful paragraphs:", usefulParagraphs.length);

    console.log(
        "Paragraph preview:",
        usefulParagraphs.slice(0, 5).map(p => p.innerText.trim())
    );
}

console.log("ARTICLE ANCESTORS:");

let current = Array.from(bestElement.querySelectorAll("p"))
    .find(p => p.innerText.trim().length > 80);

for (let i = 0; current && i < 8; i++) {
    console.log({
        tag: current.tagName,
        id: current.id,
        className: current.className,
        paragraphs: current.querySelectorAll("p").length,
        textLength: current.innerText.length,
        preview: current.innerText.trim().slice(0, 100)
    });

    current = current.parentElement;
}

// final reader datas 

if (!bestElement) {
    console.warn("CleanPage: No article content found.");
} else {
    const article = bestElement.cloneNode(true);

    const unwanted = [
        "nav",
        "footer",
        "aside",
        "script",
        "style",
        "noscript",
        "iframe",
        "form",
        "button",
        "input",
        "select",
        "textarea",
        '[role="navigation"]',
        '[role="complementary"]',
        '[aria-hidden="true"]',
        ".advertisement",
        ".social-share",
        ".search",
".search-form",
".breadcrumb",
".breadcrumbs",
".pagination",
".related-content",
".related-articles",
".product",
".shopping-cart",
'[aria-label="Search"]',
'[role="search"]',
    ];

    article.querySelectorAll(unwanted.join(",")).forEach(element => {
        element.remove();
    });
article.querySelectorAll("p").forEach(paragraph => {
    const text = paragraph.innerText.trim();

    if (text.length < 20) {
        paragraph.remove();
    }
});
    const contentTags = [
        "h1", "h2", "h3", "h4",
        "p", "ul", "ol",
        "blockquote", "pre", "table",
    ];

   const extractedBlocks = Array.from(
    article.querySelectorAll(contentTags.join(","))
).filter(element => {
    const text = element.innerText.trim();

    if (!text || text.length < 20) return false;

    if (
        /sorry|session has expired|error adding|shopping bag/i.test(text)
    ) {
        return false;
    }

    return !element.parentElement.closest(contentTags.join(","));
});
    const readerData = {
        title: pageTitle,
        content: extractedBlocks
            .map(element => element.outerHTML)
            .join("\n"),
        url: window.location.href
    };

    
console.log("CleanPage:", readerData);

const originalElements = Array.from(document.body.children);
const originalDisplays = originalElements.map(
    element => element.style.display
);

const originalOverflow = document.body.style.overflow;
const originalScroll = window.scrollY;

// css

const readerStyle = document.createElement("link");

readerStyle.rel = "stylesheet";
readerStyle.href = "https://cdn.jsdelivr.net/gh/extonz/cleanread@main/styles.css";

document.head.appendChild(readerStyle);

// html
const reader = document.createElement("div");
reader.id = "cleanread-reader";

reader.innerHTML = `
    <button
        id="cleanread-close"
        class="reader-close"
        aria-label="Cerrar lector"
    >
        &times;
    </button>

    <main class="reader-container">
        <h1 class="reader-title" id="reader-title"></h1>
        <article class="reader-content" id="reader-content"></article>
    </main>
`;


document.body.appendChild(reader);


const title = reader.querySelector("#reader-title");
const content = reader.querySelector("#reader-content");
const closeButton = reader.querySelector("#cleanread-close");

title.textContent = readerData.title;
content.innerHTML = readerData.content;

// hide original page
originalElements.forEach(element => {
    element.style.display = "none";
});

document.body.style.overflow = "hidden";

// close reader

closeButton.addEventListener("click", () => {
    reader.remove();
    readerStyle.remove();

    originalElements.forEach((element, index) => {
        element.style.display = originalDisplays[index];
    });

    document.body.style.overflow = originalOverflow;
    window.scrollTo(0, originalScroll);
});

    console.log(
    "Last extracted blocks:",
    extractedBlocks.slice(-5).map(element => element.innerText.trim())
);
}