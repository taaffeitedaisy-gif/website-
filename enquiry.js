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


const eventType = document.getElementById("eventType");
const otherEventGroup = document.getElementById("otherEventGroup");
const otherEvent = document.getElementById("otherEvent");

if (eventType) {
    eventType.addEventListener("change", () => {
        if (eventType.value === "other") {
            otherEventGroup.style.display = "block";
            otherEvent.required = true;
        } else {
            otherEventGroup.style.display = "none";
            otherEvent.required = false;
            otherEvent.value = "";
        }
    });
}

const form = document.querySelector(".enquiry-form");

if (form) {
    form.addEventListener("submit", async function(e) {
        e.preventDefault();

        const event = eventType.value === "other"
            ? document.getElementById("otherEvent").value
            : eventType.value;

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const guests = document.getElementById("guests").value;
        const date = document.getElementById("date").value;

        if (!name || !email || !phone || !guests || !date || !event) {
            alert("Please fill in all fields before submitting.");
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        try {
            const response = await fetch('http://localhost:3000/enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name, email, phone, guests, date,
                    eventType: event
                })
            });

            const data = await response.json();

            if (data.success) {
                form.reset();
                if (otherEventGroup) otherEventGroup.style.display = "none";
                submitBtn.textContent = "SUBMIT";
                submitBtn.disabled = false;

                // Show thank you message
                const thankYou = document.createElement('div');
                thankYou.className = 'thankyou-msg';
                thankYou.innerHTML = `
                    <h2>Thank you for reaching out!</h2>
                    <p>We've received your enquiry and will get back to you within 24 hours.</p>
                `;
                form.replaceWith(thankYou);
            }
        } catch (err) {
            alert("Something went wrong. Please try again.");
            submitBtn.textContent = "SUBMIT";
            submitBtn.disabled = false;
        }
    });
}
