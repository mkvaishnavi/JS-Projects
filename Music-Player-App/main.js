// SONG DATA

const songs = [
    {
        title: "Lost in the City Lights",
        artist: "Cosmo Sheldrake",
        cover: "music-player-master/music-player-master/resources/cover-1.jpg",
        src: "music-player-master/music-player-master/resources/lost-in-city-lights-145038.mp3"
    },

    {
        title: "Forest Lullaby",
        artist: "Lesfm",
        cover: "music-player-master/music-player-master/resources/cover-2.jpg",
        src: "music-player-master/music-player-master/resources/forest-lullaby-110624.mp3"
    }
];


// HTML ELEMENTS

const cover = document.querySelector("#cover");
const songTitle = document.querySelector("#song-title");
const artistName = document.querySelector("#artist-name");

const audio = document.querySelector("#audio");

const playPauseButton = document.querySelector("#play-pause");
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");

const progress = document.querySelector("#progress");

const currentTimeDisplay = document.querySelector("#current-time");
const durationDisplay = document.querySelector("#duration");


// CURRENT SONG INDEX

let currentSongIndex = 0;


// FORMAT TIME

function formatTime(seconds) {

    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);

    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


// LOAD SONG

function loadSong() {

    const song = songs[currentSongIndex];

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;

    cover.src = song.cover;
    cover.alt = `${song.title} album cover`;

    audio.src = song.src;
    audio.load();

    progress.value = 0;

    currentTimeDisplay.textContent = "0:00";
    durationDisplay.textContent = "0:00";

    playPauseButton.textContent = "▶";
    playPauseButton.setAttribute("aria-label", "Play");
}


// PLAY SONG

async function playSong() {

    try {

        await audio.play();

    } catch (error) {

        console.error("Audio playback failed:", error);

    }
}


// PAUSE SONG

function pauseSong() {

    audio.pause();

}


// PLAY / PAUSE BUTTON

playPauseButton.addEventListener("click", () => {

    if (audio.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


// UPDATE PLAY BUTTON

audio.addEventListener("play", () => {

    playPauseButton.textContent = "Ⅱ";
    playPauseButton.setAttribute("aria-label", "Pause");

});


audio.addEventListener("pause", () => {

    playPauseButton.textContent = "▶";
    playPauseButton.setAttribute("aria-label", "Play");

});


// NEXT SONG

function nextSong() {

    currentSongIndex++;

    if (currentSongIndex >= songs.length) {

        currentSongIndex = 0;

    }

    loadSong();

    playSong();

}


// PREVIOUS SONG

function previousSong() {

    if (audio.currentTime > 3) {

        audio.currentTime = 0;

        return;

    }

    currentSongIndex--;

    if (currentSongIndex < 0) {

        currentSongIndex = songs.length - 1;

    }

    loadSong();

    playSong();

}


// BUTTON EVENTS

nextButton.addEventListener("click", nextSong);

previousButton.addEventListener("click", previousSong);


// UPDATE PROGRESS BAR

audio.addEventListener("timeupdate", () => {

    if (!Number.isFinite(audio.duration)) {
        return;
    }

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;

    currentTimeDisplay.textContent =
        formatTime(audio.currentTime);

    durationDisplay.textContent =
        formatTime(audio.duration);

});


// LOAD SONG DURATION

audio.addEventListener("loadedmetadata", () => {

    durationDisplay.textContent =
        formatTime(audio.duration);

});


// SEEK THROUGH SONG

progress.addEventListener("input", () => {

    if (Number.isFinite(audio.duration)) {

        audio.currentTime =
            (progress.value / 100) * audio.duration;

    }

});


// AUTOMATICALLY PLAY NEXT SONG

audio.addEventListener("ended", nextSong);


// AUDIO ERROR

audio.addEventListener("error", () => {

    console.error("Unable to load audio file:", audio.src);

});


// INITIALIZE PLAYER

loadSong();