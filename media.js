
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