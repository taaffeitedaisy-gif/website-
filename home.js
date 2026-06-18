const musicBtn = document.getElementById("musicToggle");
const music = document.getElementById("bgMusic");
let isPlaying = false;

// Resume music if it was playing on previous page
window.addEventListener('load', () => {
    const wasPlaying = localStorage.getItem('musicPlaying') === 'true';
    const savedTime = parseFloat(localStorage.getItem('musicTime') || '0');
    
    if (wasPlaying && music) {
        music.currentTime = savedTime;
        music.play().then(() => {
            isPlaying = true;
            musicBtn.innerHTML = "❚❚";
        }).catch(() => {
            // Browser blocked autoplay — reset
            localStorage.setItem('musicPlaying', 'false');
        });
    }
});

// Save music state before leaving page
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

window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  if (!splash) return;
  setTimeout(() => {
    splash.style.transition = "opacity 0.5s ease";
    splash.style.opacity = "0";
    setTimeout(() => {
      splash.style.display = "none";
    }, 500);
  }, 2500);
});

/* IMAGE SLIDER */
const paragraphs = document.querySelectorAll('.about-text p[data-img]');
const aboutImg = document.getElementById('about-img');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            paragraphs.forEach(p => p.classList.remove('active'));
            entry.target.classList.add('active');

            const newImg = entry.target.dataset.img;
            if (newImg) {
                aboutImg.style.opacity = 0;
                setTimeout(() => {
                    aboutImg.src = newImg;
                    aboutImg.style.opacity = 1;
                }, 300);
            }
        }
    });
}, {
    threshold: 0.5,
    rootMargin: '0px 0px -30% 0px'
});

paragraphs.forEach(p => observer.observe(p));

/* STICKY HEADING */
const aboutHeading = document.querySelector('.about-left h2');
const paraList = document.querySelectorAll('.about-text p[data-img]');
const lastPara = paraList[paraList.length - 1];

window.addEventListener('scroll', () => {
    if (!aboutHeading || !lastPara) return;

    const lastParaRect = lastPara.getBoundingClientRect();
    const headingTop = 120; // matches your sticky top value

    if (lastParaRect.top <= headingTop + aboutHeading.offsetHeight) {
        // Last para has reached the heading — move together
        aboutHeading.style.position = 'relative';
        aboutHeading.style.top = 'auto';
    } else {
        aboutHeading.style.position = 'sticky';
        aboutHeading.style.top = '120px';
    }
});
const aboutSection = document.getElementById('about');
const aboutLeft = document.querySelector('.about-left');

const aboutSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            aboutLeft.style.setProperty('--before-opacity', '1');
            aboutLeft.classList.add('in-view');
        } else {
            aboutLeft.classList.remove('in-view');
        }
    });
}, { threshold: 0.1 });

aboutSectionObserver.observe(aboutSection);