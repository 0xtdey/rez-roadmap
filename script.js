document.addEventListener('DOMContentLoaded', () => {
    const phases = document.querySelectorAll('.phase');
    const progressBar = document.getElementById('timelineProgress');
    const timeline = document.querySelector('.timeline');

    // Unified scroll handler
    const updateTimeline = () => {
        const timelineRect = timeline.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const currentPhase = document.querySelector('.phase[data-status="current"]');

        if (!currentPhase) return;

        // The maximum height is the distance from timeline top to the current status marker
        const currentPhaseRect = currentPhase.getBoundingClientRect();
        const maxScrollDistance = currentPhaseRect.top - timelineRect.top + 20; // +20 to hit center of marker

        // Calculate how much of the timeline is scrolledpast
        const startPoint = windowHeight * 0.5;
        const scrollPosition = startPoint - timelineRect.top;

        let heightPx = Math.max(0, Math.min(maxScrollDistance, scrollPosition));
        progressBar.style.height = `${heightPx}px`;

        // Highlight active phase based on viewport center
        phases.forEach(phase => {
            const rect = phase.getBoundingClientRect();
            if (rect.top < windowHeight * 0.6 && rect.bottom > windowHeight * 0.4) {
                phase.classList.add('active');
                phase.classList.add('visible');
            } else {
                phase.classList.remove('active');
            }
        });
    };
    window.addEventListener('scroll', updateTimeline);
    updateTimeline(); // Initial call

    // Intersection Observer for initial entrance only
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    phases.forEach(phase => observer.observe(phase));

    // 3D Tilt Effect
    const cards = document.querySelectorAll('.version-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(1000px) rotateX(${y * -10}deg) rotateY(${x * 10}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
});
