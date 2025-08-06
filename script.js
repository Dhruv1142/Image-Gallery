document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.gallery-grid img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const themeToggleBtn = document.getElementById('theme-toggle');

    let currentIndex = 0;
    let currentImages = Array.from(images);

    
    themeToggleBtn.addEventListener('click', () => {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            body.setAttribute('data-theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
        }
    });

    
    images.forEach((img) => {
        img.addEventListener('click', () => {
            currentImages = Array.from(document.querySelectorAll('.gallery-grid img:not([style*="display: none"])'));
            const clickedIndex = currentImages.findIndex(i => i === img);
            currentIndex = clickedIndex !== -1 ? clickedIndex : 0;
            updateLightboxImage(currentImages[currentIndex]);
            lightbox.classList.add('active');
        });
    });

    
    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

   
    function navigate(direction) {
        currentIndex = (currentIndex + direction + currentImages.length) % currentImages.length;
        updateLightboxImage(currentImages[currentIndex]);
    }

    function updateLightboxImage(imgElement) {
        if (imgElement) {
            lightboxImage.src = imgElement.src;
            lightboxImage.alt = imgElement.alt;
        }
    }

    prevBtn.addEventListener('click', () => navigate(-1));
    nextBtn.addEventListener('click', () => navigate(1));

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                navigate(-1);
            } else if (e.key === 'ArrowRight') {
                navigate(1);
            } else if (e.key === 'Escape') {
                lightbox.classList.remove('active');
            }
        }
    });

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            images.forEach(img => {
                if (filter === 'all' || img.getAttribute('data-category') === filter) {
                    img.style.display = 'block';
                } else {
                    img.style.display = 'none';
                }
            });

            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
});