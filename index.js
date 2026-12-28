const PageTitle = document.title; 
const PageText = document.body.innerText;

console.log(PageTitle);
console.log(PageText);

const article = document.querySelector('article');

    if (article) {
        console.log("Article found!");
        console.log(article.innerText);
    } else {
        console.log("No article found.");
    }

    const content = 
    document.querySelector("article") || 
    documnent.querySelector("main") ||
    document.querySelector('[role="main"]') ||;

    if (content) {
        console.log("Content found!");
        console.log(content.innerText);
    } else { 
        console.log("Couldn't detect principal content.");
    }

const readerData = {
    title: document.title,
    content: content ? content.innerText : document.body.innerText,
    url: window.location.href
};

console.log(readerData);