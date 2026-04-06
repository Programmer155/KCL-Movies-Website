function toggleAccordion(header) {
    const content = header.nextElementSibling;
    const icon = header.querySelector(".icon");

    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.textContent = "+";
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.textContent = "−";
    }
}