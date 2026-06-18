document.addEventListener("DOMContentLoaded", () => {

    const container = document.querySelector('.services-scroll-container');
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');
    if (!container) return;

    let isScrolling = false;
    let currentIndex = 0;
    const sections = document.querySelectorAll('.service-section');
    const total = sections.length;

    function goToSection(index) {
        if (index < 0 || index >= total) return;
        currentIndex = index;
        container.scrollTo({
            left: currentIndex * container.offsetWidth,
            behavior: 'smooth'
        });
    }

    function isInView() {
        const rect = container.getBoundingClientRect();
        return rect.top <= 10 && rect.bottom > window.innerHeight * 0.5;
    }

    // Hide/show header
    window.addEventListener('scroll', () => {
        if (isInView()) {
            header.style.transition = 'transform 0.5s ease';
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transition = 'transform 0.5s ease';
            header.style.transform = 'translateY(0)';
        }
    });

    // Keyboard support
    window.addEventListener('keydown', (e) => {
        if (!isInView()) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            if (currentIndex === total - 1) {
                header.style.transform = 'translateY(0)';
                footer.scrollIntoView({ behavior: 'smooth' });
                return;
            }
            if (!isScrolling) {
                isScrolling = true;
                goToSection(currentIndex + 1);
                setTimeout(() => { isScrolling = false; }, 1000);
            }
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            if (currentIndex === 0) return;
            if (!isScrolling) {
                isScrolling = true;
                goToSection(currentIndex - 1);
                setTimeout(() => { isScrolling = false; }, 1000);
            }
        }
    });

    // Wheel
    document.addEventListener('wheel', (e) => {
        if (!isInView()) return;

        if (currentIndex === 0 && e.deltaY < 0) return;

        if (currentIndex === total - 1 && e.deltaY > 0) {
            e.preventDefault();
            header.style.transform = 'translateY(0)';
            footer.scrollIntoView({ behavior: 'smooth' });
            return;
        }

        e.preventDefault();

        if (isScrolling) return;
        isScrolling = true;

        if (e.deltaY > 0) {
            goToSection(currentIndex + 1);
        } else {
            goToSection(currentIndex - 1);
        }

        setTimeout(() => { isScrolling = false; }, 1000);

    }, { passive: false });

});

// MUSIC
const musicBtn = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");
let isPlaying = false;

window.addEventListener('load', () => {
    const wasPlaying = localStorage.getItem('musicPlaying') === 'true';
    const savedTime = parseFloat(localStorage.getItem('musicTime') || '0');

    if (wasPlaying && music) {
        music.currentTime = savedTime;
        music.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = "❚❚";
        }).catch(() => {
            localStorage.setItem('musicPlaying', 'false');
        });
    }
});

window.addEventListener('beforeunload', () => {
    localStorage.setItem('musicPlaying', isPlaying.toString());
    localStorage.setItem('musicTime', music.currentTime.toString());
});

if (musicBtn && music) {
    musicBtn.addEventListener("click", () => {
        if (isPlaying) {
            music.pause();
            musicBtn.innerHTML = "♫";
            localStorage.setItem('musicPlaying', 'false');
        } else {
            music.play();
            musicBtn.innerHTML = "❚❚";
            localStorage.setItem('musicPlaying', 'true');
        }
        isPlaying = !isPlaying;
    });
}
function isInView() {
    const wrapper = document.querySelector('.services-sticky-wrapper');
    const rect = wrapper.getBoundingClientRect();
    return rect.top <= 0 && rect.bottom >= window.innerHeight;
}