# CleanRead

A  distraction-free reading mode for the web.

CleanRead transforms web pages into a clean reading environment by automatically detecting and extracting their main content.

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

