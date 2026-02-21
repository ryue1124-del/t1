document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('tap-me');
    const title = document.querySelector('h1');
    const messages = [
        "Simplify.",
        "Refine.",
        "Elevate.",
        "Beautiful.",
        "Minimal."
    ];
    let index = 0;

    button.addEventListener('click', () => {
        // Toggle title text
        index = (index + 1) % messages.length;
        
        // Brief pulse effect
        title.classList.remove('pulse');
        void title.offsetWidth; // Force reflow
        title.classList.add('pulse');
        
        title.textContent = messages[index];
        
        // Feedback
        console.log(`Changed message to: ${messages[index]}`);
    });
});
