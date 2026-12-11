document.querySelectorAll('.nav-menu a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

console.log("¡Portafolio interactivo cargado correctamente!");

const player = document.getElementById('universal-player');
const lockScreen = document.getElementById('lock-screen');
const passwordInput = document.getElementById('password-input');
const unlockBtn = document.getElementById('unlock-btn');
const lockError = document.getElementById('lock-error');
const ambientPlayer = document.getElementById('ambient-player');
const ambientToggle = document.getElementById('ambient-toggle');

if (ambientPlayer) {
    ambientPlayer.volume = 0.25;
}

function playSong(songName) {
    if (ambientPlayer && ambientToggle) {
        ambientPlayer.pause();
        ambientToggle.textContent = '▶️ Ambiente';
    }

    player.src = songName;
    player.play()
        .then(() => {
            console.log("Reproduciendo con éxito: " + songName);
        })
        .catch(error => {
            console.log("Error al reproducir: ", error);
            alert("Para escuchar la música, asegúrate de tener el archivo '" + songName + "' guardado en la misma carpeta de tu proyecto.");
        });
}

function pauseSong() {
    player.pause();
}

if (lockScreen) {
    document.body.classList.add('locked');
}

function checkPassword() {
    const value = passwordInput.value.trim().toLowerCase();

    if (value === 'ivu') {
        lockScreen.classList.add('hidden');
        document.body.classList.remove('locked');
        lockError.textContent = '';

        if (ambientPlayer && ambientToggle) {
            ambientToggle.classList.remove('hidden');
            ambientPlayer.play()
                .then(() => {
                    ambientToggle.textContent = '⏸️ Ambiente';
                })
                .catch(() => {
                    ambientToggle.textContent = '▶️ Ambiente';
                });
        }
    } else {
        lockError.textContent = 'Error, ingrese la contraseña';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

unlockBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

if (ambientPlayer && ambientToggle) {
    ambientToggle.addEventListener('click', () => {
        if (ambientPlayer.paused) {
            ambientPlayer.play();
            ambientToggle.textContent = '⏸️ Ambiente';
        } else {
            ambientPlayer.pause();
            ambientToggle.textContent = '▶️ Ambiente';
        }
    });
}
function selectSubject(buttonElement, subjectName) {
    document.querySelectorAll('.pill-btn').forEach(btn => btn.classList.remove('active'));
    buttonElement.classList.add('active');
    
    const msg = document.getElementById('selected-subject-msg');
    msg.textContent = '¡Has seleccionado "' + subjectName + '" como tu favorita de hoy! 🌟';
}

const stars = document.querySelectorAll('.star');
const ratingMsg = document.getElementById('rating-msg');

stars.forEach(star => {
    star.addEventListener('click', () => {
        const rating = star.getAttribute('data-value');
        
        stars.forEach(s => {
            if (s.getAttribute('data-value') <= rating) {
                s.classList.add('selected');
            } else {
                s.classList.remove('selected');
            }
        });

        ratingMsg.textContent = '¡Gracias por calificarnos con ' + rating + ' de 5 estrellas! ';
    });
});