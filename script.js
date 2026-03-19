// Build the massive text string
const stringUnit = "I Love YOUUUU احححبببجججج ";
const unitCount = 400; 
let fullText = "";
for(let i=0; i<unitCount; i++) {
    fullText += stringUnit;
}

document.getElementById('textGrid').innerText = fullText + "\n\n" + fullText;

// Typing Logic for "iboooo" makes it deliberately slower
const text = "iboooo";
const signatureElement = document.getElementById('signature-type');
let charIndex = 0;

function typeWriter() {
    if (charIndex < text.length) {
        signatureElement.innerHTML += text.charAt(charIndex);
        charIndex++;
        // Slower typing
        const delay = Math.random() * 200 + 200;
        setTimeout(typeWriter, delay);
    } else {
        setTimeout(() => {
            signatureElement.classList.add('hide-cursor');
        }, 3000);
    }
}

// Start typing after a short delay
setTimeout(typeWriter, 1200);
