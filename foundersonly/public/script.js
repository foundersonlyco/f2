document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const cursor = document.getElementById('custom-cursor');
    const links = document.querySelectorAll('.btn, a, .bento-item');

    // 1. Custom Cursor Movement
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // 2. Magnetic Button Effect & Cursor Scaling
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(4)';
            cursor.style.background = 'rgba(255,255,255,0.1)';
        });
        
        link.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.background = 'white';
        });

        if (link.classList.contains('magnetic')) {
            link.addEventListener('mousemove', (e) => {
                const rect = link.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                link.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
            });
            link.addEventListener('mouseleave', () => {
                link.style.transform = `translate(0px, 0px)`;
            });
        }
    });

    // 3. Scroll Reveal Logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
});