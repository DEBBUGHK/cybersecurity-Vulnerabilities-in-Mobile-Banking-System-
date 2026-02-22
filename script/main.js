// Mobile menu toggle
function menu_toggle(){
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Toggle tip completion (visual only, no storage)
function toggleTip(element) {
    element.classList.toggle('completed');
}

menu_toggle(); 
toggleTip();