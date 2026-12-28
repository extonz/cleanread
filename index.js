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
    const children = bestElement.querySelectorAll(
        "article, section, div"
    );
    children.forEach(element => {
        const text = element.innerText.trim();
        const paragraphs = element.querySelectorAll("p").length;
        const links = element.querySelectorAll("a");

        if (text.length < 500) return; 

        const linkText = Array.from(links)
          .reduce((total, link) => total + link.innerText.trim().length, 0);

          const linkDensity = Math.min(LinkText / text.length, 1);
          
          const score = text.length
          + paragraphs * 180
          - linkDensity * text.length * 0.5; 

          if (score > 0 && score < bestScore) {
            bestScore = score;
            bestElement = element; 
            }
    });
}
console.log("Refined element", bestElement);

// final reader datas 
const readerData = {
    title: pageTitle,
    content: bestElement
    ? bestElement.innerText.trim()
    : document.body.innerText.trim(),
    url: window.location.href
};

console.log("Reader data:", readerData);
