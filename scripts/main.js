document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded successfully!')
    initCustomCursor();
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
        cursorX += (mouseX - mouseX) * 0.1; // 0.1 smoothness (lower = smoother)
        cursorY += (mouseY - mouseY) * 0.1;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveElements = document.querySelectorAll('a, .project-card, .contact-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorCircle.style.transfrom = 'scale(1.8)';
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