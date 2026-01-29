/* 
   ----------------------------------------------------------
   ❤️ CONFIGURACIÓN DE TU REGALO ❤️
   ----------------------------------------------------------
*/

const CONFIG = {
    // 1. TU NOMBRE
    autor: "Tu novia que te ama",

    // 2. PLAYLIST (Datos preservados)
    playlist: [
        {
            titulo: "Eso eres para mí",
            descripcion: "Mi hogar",
            cover: "im5.jpg",
            audio: "X_aqui.mp3"
        },
        {
            titulo: "Lo bonito de estar a tu lado",
            descripcion: "Cada vez que te siento cerca, escucharte, es lo mejor",
            cover: "imagen2.jpg",
            audio: "Bailame.mp3"
        },
        {
            titulo: "Eres mi lugar seguro",
            descripcion: "Abrazame la vida enteraaaa",
            cover: "im8.jpg",
            audio: "Patadas.mp3"
        },
        {
            titulo: "Quedate siempre",
            descripcion: "Tu me viste diferente, lo eres todo para mí",
            cover: "imagen1.jpg",
            audio: "Bemaste.mp3"
        },
        {
            titulo: "Quiero que seas Tú",
            descripcion: "Eres todo lo que siempre quise y quiero, no quiero a nadie más",
            cover: "im4.jpg",
            audio: "aquel_nap.mp3"
        },
        {
            titulo: "No hay nada mejor",
            descripcion: "Definitivamente cuando estamos juntas no nos falta nada",
            cover: "im3.jpg",
            audio: "Nada.mp3"
        },
        {
            titulo: "Toda una vida",
            descripcion: "Si tu me quieres tengo toda una vida para darte mi amor",
            cover: "im6.jpg",
            audio: "Vida.mp3"
        },
        {
            titulo: "Cuando te conocí",
            descripcion: "Esta cancion siempre será nuestra",
            cover: "im7.jpg",
            audio: "Paraiso.mp3"
        }
    ],

    // 3. TU CARTA (Texto preservado)
    carta: `
    Mi amor, <br><br>

    Gracias por aparecer en mi vida. Sin darme cuenta, te convertiste en lo mejor que me pudo pasar y, cuando miro atrás, me doy cuenta de cuánto ha mejorado todo desde que estás conmigo. Contigo todo se siente más tranquilo, más bonito, y mi corazón está en paz.
    <br><br>

    A tu lado he aprendido a disfrutar más el presente, a valorar los momentos mas simples y a sentirme bien siendo yo. Amo la calma que me transmites, la forma en que me haces sonreír y lo fácil que es compartir la vida contigo.
    <br><br>  

    Hice esta playlist pensando en ti, cada fragmento de una canción representa un pedacito de lo que siento, de todo lo que a veces no sé cómo decirte con palabras. Es mi manera de expresarte cuánto te amo y lo importante que eres para mí.
    <br><br>

    Gracias por ser mi compañera, mi mejor amiga y mi amor,por hacer que estos meses sean tan especiales, a tu lado soy demasiado feliz.
    <br><br>

    Felices 6 meses, amor de mi vida. ❤️
    `
};


/* 
   ----------------------------------------------------------
   LÓGICA DEL PROGRAMA (Original Restaurada)
   ----------------------------------------------------------
*/

document.addEventListener('DOMContentLoaded', () => {
    initPlayer();
    renderLetter();
});

// --- REPRODUCTOR DE MÚSICA & LISTA ---
function initPlayer() {
    let currentSongIndex = 0;
    let isPlaying = false;

    // Elementos DOM Reproductor Principal
    const coverImage = document.getElementById('cover-image');
    const songTitle = document.getElementById('song-title');
    const songDesc = document.getElementById('song-desc');
    const audioPlayer = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-btn');
    const playIcon = document.getElementById('play-icon');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const trackListContainer = document.getElementById('track-list-container');
    const progressFill = document.querySelector('.progress-fill');

    // Inicializar
    loadSong(currentSongIndex);
    renderTrackList();

    function loadSong(index) {
        if (CONFIG.playlist.length === 0) return;

        const song = CONFIG.playlist[index];
        coverImage.src = song.cover;
        songTitle.innerText = song.titulo;
        songDesc.innerText = song.descripcion;
        audioPlayer.src = song.audio;

        updateActiveTrackInList(index);
    }

    function togglePlay() {
        if (CONFIG.playlist.length === 0) return;
        if (isPlaying) pauseSong();
        else playSong();
    }

    function playSong() {
        isPlaying = true;
        playIcon.innerText = 'pause';
        audioPlayer.play();
        coverImage.style.transform = "scale(1.05)";
    }

    function pauseSong() {
        isPlaying = false;
        playIcon.innerText = 'play_arrow';
        audioPlayer.pause();
        coverImage.style.transform = "scale(1)";
    }

    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex > CONFIG.playlist.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = CONFIG.playlist.length - 1;
        }
        loadSong(currentSongIndex);
        if (isPlaying) playSong();
    }

    // Actualizar barra de progreso
    audioPlayer.addEventListener('timeupdate', () => {
        if (audioPlayer.duration) {
            const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressFill.style.width = percent + "%";
        }
    });

    // Renderizar la lista
    function renderTrackList() {
        trackListContainer.innerHTML = '';
        CONFIG.playlist.forEach((song, index) => {
            const row = document.createElement('div');
            row.classList.add('track-item');
            if (index === currentSongIndex) row.classList.add('active');

            row.innerHTML = `
                <div class="track-num">${index + 1}</div>
                <div class="track-info">
                    <div class="track-title">${song.titulo}</div>
                    <div class="track-desc">${song.descripcion}</div>
                </div>
            `;

            row.addEventListener('click', () => {
                currentSongIndex = index;
                loadSong(currentSongIndex);
                playSong();
            });

            trackListContainer.appendChild(row);
        });
    }

    function updateActiveTrackInList(index) {
        const rows = document.querySelectorAll('.track-item');
        rows.forEach((row, i) => {
            if (i === index) {
                row.classList.add('active');
            } else {
                row.classList.remove('active');
            }
        });
    }

    playBtn.addEventListener('click', togglePlay);
    nextBtn.addEventListener('click', nextSong);
    prevBtn.addEventListener('click', prevSong);
    audioPlayer.addEventListener('ended', nextSong);
}

// --- RENDERIZAR CARTA ---
function renderLetter() {
    document.getElementById('letter-content').innerHTML = CONFIG.carta;
    document.getElementById('my-name').innerText = CONFIG.autor;
}