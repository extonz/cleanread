# CleanRead

A  distraction-free reading mode for the web.

CleanRead transforms web pages into a clean reading environment by automatically detecting and extracting their main content.

# Bookmark

Use this to create a new bookmark with the code of CleanRead:
```
javascript:(()=>{const t=document.title,u=window.location.href,s=["article",'[itemprop="articleBody"]',".mw-parser-output",".post-content",".entry-content",".article-content",".markdown-body",".docs-content","main"];let b=null,m=0;s.forEach(q=>document.querySelectorAll(q).forEach(e=>{const x=e.innerText.trim(),p=e.querySelectorAll("p").length;if(x.length<250)return;const l=Array.from(e.querySelectorAll("a")).reduce((a,c)=>a+c.innerText.length,0),d=Math.min(l/x.length,1);let n=x.length+p*180-d*x.length*.5;if(e.tagName==="ARTICLE")n+=1000;if(e.matches('[itemprop="articleBody"]'))n+=2000;if(e.matches(".mw-parser-output"))n+=1500;if(e.tagName==="MAIN")n+=500;if(n>m)m=n,b=e}));if(!b){alert("CleanRead: No se ha encontrado contenido para leer.");return}const a=b.cloneNode(true),w=["nav","footer","aside","script","style","noscript","iframe","form","button","input","select","textarea",'[role="navigation"]','[role="complementary"]','[aria-hidden="true"]',".advertisement",".social-share",".search",".search-form",".breadcrumb",".breadcrumbs",".pagination",".related-content",".related-articles",".product",".shopping-cart",'[aria-label="Search"]','[role="search"]'];a.querySelectorAll(w.join(",")).forEach(e=>e.remove());a.querySelectorAll("p").forEach(e=>{if(e.innerText.trim().length<20)e.remove()});const tags="h1,h2,h3,h4,p,ul,ol,blockquote,pre,table",blocks=Array.from(a.querySelectorAll(tags)).filter(e=>{const x=e.innerText.trim();return x.length>=20&&!/sorry|session has expired|error adding|shopping bag/i.test(x)&&!e.parentElement.closest(tags)});if(!blocks.length){alert("CleanRead: No se ha encontrado texto suficiente.");return}const data=blocks.map(e=>e.outerHTML).join("\n"),els=Array.from(document.body.children),displays=els.map(e=>e.style.display),overflow=document.body.style.overflow,scroll=window.scrollY,style=document.createElement("link");style.rel="stylesheet";style.href="https://cdn.jsdelivr.net/gh/extonz/cleanread@main/styles.css";document.head.appendChild(style);const r=document.createElement("div");r.id="cleanread-reader";r.innerHTML='<button id="cleanread-close" class="reader-close" aria-label="Cerrar lector">&times;</button><main class="reader-container"><h1 class="reader-title" id="reader-title"></h1><article class="reader-content" id="reader-content"></article></main>';document.body.appendChild(r);r.querySelector("#reader-title").textContent=t;r.querySelector("#reader-content").innerHTML=data;els.forEach(e=>e.style.display="none");document.body.style.overflow="hidden";r.querySelector("#cleanread-close").addEventListener("click",()=>{r.remove();style.remove();els.forEach((e,i)=>e.style.display=displays[i]);document.body.style.overflow=overflow;window.scrollTo(0,scroll)})})();
```

# How it works

1. Detection: Scans the webpage using DOM selectors to identify potential content containers.
2. Selection: Evaluates candidates based on text length, paragraph count and link density.
3. Extraction: Clones the selected content and removes unnecessary elements.
4. Presentation: Displays the extracted text in a minimal, dark reading interface.
5. Restoration: Closes the reader and restores the original webpage and scroll position.

# Technologies used

- JavaScript (Vanilla JS): Content detection, extraction and DOM manipulation.
- HTML5: Dynamically generated reading interface.
- CSS3: Layout, typography and dark theme.
- jsDelivr: CSS delivery through CDN.
- GitHub: Source code and version control.

# Warning

Even tho this is a final version, take in mind that some websites could not work. I'm working on the compatibility of this bookmarklet. 

