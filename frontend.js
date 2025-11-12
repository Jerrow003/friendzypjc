// Navigation active state
document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item, .mobile-nav-item').forEach(i => {
            i.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// Mobile menu toggle
document.querySelector('.mobile-nav-toggle').addEventListener('click', function() {
    const mobileNav = document.querySelector('.mobile-nav');
    mobileNav.style.display = mobileNav.style.display === 'none' ? 'block' : 'none';
});

// Like functionality
document.querySelectorAll('.engagement-btn').forEach(btn => {
    if (btn.querySelector('.fa-heart')) {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                this.classList.add('active');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                this.classList.remove('active');
            }
        });
    }
});

// Connect buttons
document.querySelectorAll('.connection-action').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.textContent === 'Connect') {
            this.textContent = 'Connected';
            this.style.color = 'var(--text-light)';
        } else {
            this.textContent = 'Connect';
            this.style.color = 'var(--primary)';
        }
    });
});

// Post action buttons
document.querySelectorAll('.post-action').forEach(action => {
    action.addEventListener('click', function() {
        if (this.querySelector('.fa-paper-plane')) {
            const input = document.querySelector('.post-input-field');
            if (input.value.trim() !== '') {
                alert('Post shared successfully!');
                input.value = '';
            } else {
                alert('Please write something to share!');
                input.focus();
                input.style.boxShadow = '0 0 0 2px #e53e3e';
                setTimeout(() => {
                    input.style.boxShadow = '';
                }, 2000);
            }
        }
    });
});

// Hover effects for cards
document.querySelectorAll('.post-card, .connection, .event').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Hide mobile nav by default on larger screens
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.querySelector('.mobile-nav').style.display = 'none';
    }
});