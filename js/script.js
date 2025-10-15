// MOBILE MENU FUNCTIONALITY
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // Toggle mobile menu
    if (mobileMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Dropdown functionality for mobile
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            
            // Reset hamburger icon
            const spans = mobileMenu.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// CHAT WIDGET FUNCTIONALITY
let standbyTimeout;

function openChat() {
    document.getElementById('chatWindow').style.display = 'flex';
    setGreeting();
    resetStandby();
}

function closeChat() {
    document.getElementById('chatWindow').style.display = 'none';
    clearTimeout(standbyTimeout);
}

function setGreeting() {
    const hours = new Date().getHours();
    const greeting = hours < 12 ? 'Goedemorgen' : hours < 18 ? 'Goedemiddag' : 'Goedenavond';
    document.getElementById('greeting').innerHTML = `<strong>${greeting}</strong> 👋 Welkom bij RS Luxury! We staan klaar om je volledig te ontzorgen en al je vragen te beantwoorden. Hoe kunnen we je vandaag helpen?`;
}

function resetStandby() {
    clearTimeout(standbyTimeout);
    standbyTimeout = setTimeout(() => {
        showStandbyMenu();
    }, 10000); // 10 seconden
}

function showStandbyMenu() {
    const hours = new Date().getHours();
    const standbyGreeting = hours < 12 ? 'Goedemorgen' : hours < 18 ? 'Goedemiddag' : 'Goedenavond';
    document.getElementById('standby-greeting').innerHTML = `<strong>${standbyGreeting}</strong>`;
    hideAllMenus();
    document.getElementById('standby-menu').classList.remove('hidden');
}

function hideAllMenus() {
    const menus = document.querySelectorAll('.chat-body > div');
    menus.forEach(menu => menu.classList.add('hidden'));
}

function showSubmenu(menuId) {
    hideAllMenus();
    document.getElementById(`submenu-${menuId}`).classList.remove('hidden');
    resetStandby();
}

function goBack() {
    hideAllMenus();
    document.getElementById('main-menu').classList.remove('hidden');
    resetStandby();
}

// Close chat when clicking outside
document.addEventListener('click', function(e) {
    const chatWindow = document.getElementById('chatWindow');
    const chatButton = document.querySelector('.chat-button');
    
    if (chatWindow.style.display === 'flex' && 
        !chatWindow.contains(e.target) && 
        !chatButton.contains(e.target)) {
        closeChat();
    }
});