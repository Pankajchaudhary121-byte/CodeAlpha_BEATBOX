
// =====================================
// BEATBOX - MUSIC PLAYER
// =====================================

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");
const cover = document.getElementById("cover");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const playlist = document.getElementById("playlist");

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

// MUSIC COLLECTION

const songs = [
    {
        title: "Dreams",
        artist: "Electronic Vibes",
        cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=600",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Midnight Dreams",
        artist: "Night Waves",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Lost in Music",
        artist: "Deep Sounds",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Feel the Rhythm",
        artist: "DJ Universe",
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    }
];

let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

// FORMAT TIME

function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

// LOAD SONG

function loadSong(index) {

    songIndex = index;

    const song = songs[songIndex];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    audio.src = song.src;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    renderPlaylist();

}

// PLAY SONG

function playSong() {

    audio.play().then(() => {
        isPlaying = true;
        playBtn.textContent = "Ⅱ";
        document.querySelector(".playing-indicator")
            .classList.remove("paused");
    }).catch(error => {
        console.error("Playback failed:", error);
        isPlaying = false;
        playBtn.textContent = "▶";
    });

}

// PAUSE SONG

function pauseSong() {

    audio.pause();

    isPlaying = false;

    playBtn.textContent = "▶";

    document.querySelector(".playing-indicator")
        .classList.add("paused");

}

// PLAY / PAUSE

playBtn.addEventListener("click", () => {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

});

// NEXT SONG

function nextSong() {

    if (isShuffle && songs.length > 1) {

        let randomIndex;

        do {
            randomIndex = Math.floor(Math.random() * songs.length);
        } while (randomIndex === songIndex);

        songIndex = randomIndex;

    } else {

        songIndex = (songIndex + 1) % songs.length;

    }

    loadSong(songIndex);
    playSong();

}

// PREVIOUS SONG

function previousSong() {

    if (audio.currentTime > 3) {

        audio.currentTime = 0;
        return;

    }

    songIndex = (songIndex - 1 + songs.length) % songs.length;

    loadSong(songIndex);
    playSong();

}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

// SONG DURATION

audio.addEventListener("loadedmetadata", () => {

    duration.textContent = formatTime(audio.duration);

});

// UPDATE PROGRESS

audio.addEventListener("timeupdate", () => {

    if (audio.duration && Number.isFinite(audio.duration)) {

        const percentage =
            (audio.currentTime / audio.duration) * 100;

        progress.value = percentage;

        currentTime.textContent =
            formatTime(audio.currentTime);

    }

});

// SEEK SONG

progress.addEventListener("input", () => {

    if (audio.duration && Number.isFinite(audio.duration)) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});

// VOLUME CONTROL

audio.volume = Number(volume.value);

volume.addEventListener("input", () => {

    audio.volume = Number(volume.value);

});

// SHUFFLE

shuffleBtn.addEventListener("click", () => {

    isShuffle = !isShuffle;

    shuffleBtn.classList.toggle("active", isShuffle);

});

// REPEAT

repeatBtn.addEventListener("click", () => {

    isRepeat = !isRepeat;

    repeatBtn.classList.toggle("active", isRepeat);

    audio.loop = isRepeat;

});

// AUTOPLAY NEXT TRACK

audio.addEventListener("ended", () => {

    if (!isRepeat) {
        nextSong();
    }

});

// RENDER PLAYLIST

function renderPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const item = document.createElement("div");

        item.className =
            "song-item" +
            (index === songIndex ? " active" : "");

        item.innerHTML = `
            <img src="${song.cover}" alt="Album artwork">

            <div class="song-details">
                <strong>${song.title}</strong>
                <p>${song.artist}</p>
            </div>

            <span class="track-number">
                ${String(index + 1).padStart(2, "0")}
            </span>
        `;

        item.addEventListener("click", () => {

            loadSong(index);
            playSong();

        });

        playlist.appendChild(item);

    });

    document.getElementById("song-count").textContent =
        `${String(songs.length).padStart(2, "0")} TRACKS`;

}

// SIDEBAR PLAYLIST NAVIGATION

document.getElementById("playlist-nav")
    .addEventListener("click", () => {

        document.getElementById("playlist-section")
            .scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

    });

// INITIALIZE PLAYER

loadSong(0);

audio.volume = 0.7;

renderPlaylist();
