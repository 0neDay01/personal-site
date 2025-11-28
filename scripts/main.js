document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded successfully!')
    initCustomCursor();
    initTerminalTyping();
});

// Custom Cursor
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorCircle = document.querySelector('.cursor-circle');

    if (!cursor) {
        console.error('Could not find .custom-cursor');
        return;
    }

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    // Listen for mouse movement 
    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        console.log('Mouse moved to: ', mouseX, mouseY) //debugging
    });

    // Animate cursor
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1; // 0.1 smoothness (lower = smoother)
        cursorY += (mouseY - cursorY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveElements = document.querySelectorAll('a, .project-card, .contact-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorCircle.style.transform = 'scale(1.8)';
            cursorCircle.style.borderColor = '#ffff00';
            cursorCircle.style.background = 'rgba(255, 255, 0, 0.1)'; //hexa doesn't support transparency 
        });

        element.addEventListener('mouseleave', () => {
            cursorCircle.style.transfrom = 'scale(1)';
            cursorCircle.style.borderColor = '#00ff00';
            cursorCircle.style.background = 'transparent'
        });
    });
    console.log('Custom cursor initialized successfully!');
    }

    // Addind terminal typing
    function initTerminalTyping() {
        const facts = [
            "Linux enthusiast",
            "TryHackMe pioneer",
            "Docker container wizard",
            "Proxmox lab builder",
            "Cybersecurity student",
            "Open source contributor",
            "Terminal power user",
            "Red team apprentice",
            "Blue team defender",
            "Self-taught developer"
        ]

        const promptSymbol = document.querySelector('.prompt-symbol');
        const typingText = document.querySelector('.typing-text');
        
        if (!promptSymbol || !typingText) {
            console.error('Terminal elements not found');
            return;
        }
    
        // Set the prompt symbol
        promptSymbol.textContent = '> ';
    
        let currentFactIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
    
        function type() {
            const currentFact = facts[currentFactIndex];
            
            // Deleting characters
            if (isDeleting) {                
                typingText.textContent = currentFact.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; 

            // Typing characters
            } else {
                typingText.textContent = currentFact.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
    
            // When word is complete
            if (!isDeleting && charIndex === currentFact.length) {
                typingSpeed = 2000; // Pause at end
                isDeleting = true;
            }
            
            // When word is deleted
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                currentFactIndex = (currentFactIndex + 1) % facts.length;
                typingSpeed = 500;
            }
            setTimeout(type, typingSpeed);
        }
        
        // Start typing after a short delay
        setTimeout(type, 1000);
    }