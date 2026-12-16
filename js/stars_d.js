document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('stars');
    if (!container) return;

    const stars = container.querySelectorAll('.star');

    // При движении мыши по контейнеру — вычисляем смещение для каждой звезды
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        stars.forEach(star => {
            const starRect = star.getBoundingClientRect();
            // центр звезды относительно контейнера
            const starX = starRect.left + starRect.width / 2 - rect.left;
            const starY = starRect.top + starRect.height / 2 - rect.top;

            // расстояние до курсора
            const dx = mouseX - starX;
            const dy = mouseY - starY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // если курсор рядом (например, < 150px) — звезда слегка сдвигается
            const maxDist = 150;
            if (dist < maxDist) {
                // чем ближе курсор, тем сильнее сдвиг
                const strength = (1 - dist / maxDist) * 12; // максимум 12px
                const angle = Math.atan2(dy, dx);
                const offsetX = Math.cos(angle) * strength;
                const offsetY = Math.sin(angle) * strength;

                star.style.setProperty('--dx', `${offsetX}px`);
                star.style.setProperty('--dy', `${offsetY}px`);
            } else {
                // далеко — сброс
                star.style.setProperty('--dx', '0px');
                star.style.setProperty('--dy', '0px');
            }
        });
    });

    // При уходе мыши — сброс
    container.addEventListener('mouseleave', () => {
        stars.forEach(star => {
            star.style.setProperty('--dx', '0px');
            star.style.setProperty('--dy', '0px');
        });
    });
});