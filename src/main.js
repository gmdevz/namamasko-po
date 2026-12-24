
import './style.css';

const $ = id => document.getElementById(id);

const music = $('music');
const modal = $('modal');

const MUSIC_START_TIME = 7;
const MUSIC_VOLUME = 0.5;

let started = false;

// ==============================
// BACKGROUND MUSIC
// ==============================

music.loop = false;
music.volume = MUSIC_VOLUME;
music.preload = 'auto';

// Restart music at 00:07 whenever the song ends
music.addEventListener('ended', () => {
    music.currentTime = MUSIC_START_TIME;

    music.play().catch(error => {
        console.error('Music restart failed:', error);
    });
});

// Play music starting at 00:07
async function playMusic() {
    if (started || !music.paused) return;

    try {
        music.currentTime = MUSIC_START_TIME;

        await music.play();

        started = true;

        console.log('Christmas music started.');

        // Remove fallback listeners after successful playback
        document.removeEventListener('click', playMusic);
        document.removeEventListener('touchend', playMusic);
        document.removeEventListener('keydown', playMusic);

    } catch (error) {
        if (error.name === 'NotAllowedError') {
            console.log('Autoplay blocked. Waiting for interaction.');
        } else {
            console.error('Music playback failed:', error);
        }
    }
}

// Register fallback listeners
document.addEventListener('click', playMusic);
document.addEventListener('touchend', playMusic);
document.addEventListener('keydown', playMusic);

// Attempt automatic playback immediately
playMusic();

// ==============================
// ANGPAO MODAL
// ==============================

// Open angpao without interrupting music
$('open').addEventListener('click', () => {
    modal.showModal();
});

// Close angpao
for (const id of ['close', 'back']) {
    $(id).addEventListener('click', () => {
        modal.close();
    });
}

// Close when clicking outside the modal
modal.addEventListener('click', e => {
    if (e.target === modal) {
        modal.close();
    }
});

// Restore focus after closing
modal.addEventListener('close', () => {
    $('open').focus();
});

// ==============================
// QR CODE
// ==============================

const qr = $('qr');

function ready() {
    qr.hidden = false;
    $('placeholder').hidden = true;
    $('save').hidden = false;
}

qr.addEventListener('load', ready);

if (qr.complete && qr.naturalWidth) {
    ready();
}

// ==============================
// CHRISTMAS PARTICLES
// ==============================

for (let i = 0; i < 30; i++) {
    const p = document.createElement('span');

    p.className = 'particle';
    p.textContent = i % 5 === 0 ? '✧' : '•';

    Object.assign(p.style, {
        left: `${i * 37 % 100}%`,
        opacity: String(.15 + i % 5 * .12),
        fontSize: `${4 + i % 8}px`,
        animationDuration: `${6 + i % 8}s`,
        animationDelay: `-${i % 12}s`
    });

    $('particles').append(p);
}
