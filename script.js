const audio = document.getElementById("audio");
const playPauseBtn = document.getElementById("playPause");
const playPauseIcon = document.getElementById("playPauseIcon");
const progressBar = document.getElementById("progressBar");
const progressBarContainer = document.getElementById("progressBarContainer");
const fileInput = document.getElementById("fileInput");
const dropArea = document.getElementById("dropArea");
const coverImage = document.getElementById("coverImage");
const songTitle = document.getElementById("songTitle");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const playlistEl = document.getElementById("playlistEl");
const addSongsBtn = document.getElementById("addSongsBtn");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

let playlist = [
  { name: "Justin Bieber ft. Nicki Minaj - Beauty And A Beat", url: "songs/beauty_and_a_beat.mp3" },
  { name: "Kendrick Lamar & SZA - All The Stars", url: "songs/all_the_stars.mp3" },
  { name: "Natasha Bedingfield - Pocketful of Sunshine", url: "songs/pocketful_of_sunshine.mp3" },
];

let currentIndex = -1;
let isPlaying = false;

const coverImages = ["default-cover.png", "default-cover1.png", "default-cover2.png"];

function getSequentialCover(index) {
  return coverImages[index % coverImages.length];
}

function formatTime(seconds) {
  if (!isFinite(seconds) || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function renderPlaylist() {
  playlistEl.innerHTML = "";
  playlist.forEach((song, i) => {
    const li = document.createElement("li");
    li.className = i === currentIndex ? "active" : "";
    li.innerHTML = `<span class="track-num">${i + 1}.</span><span>${song.name}</span>`;
    li.addEventListener("click", () => {
      currentIndex = i;
      loadSong(currentIndex);
      playSong();
    });
    playlistEl.appendChild(li);
  });
}

function loadSong(index) {
  const song = playlist[index];
  if (!song) return;

  audio.src = song.url;
  songTitle.textContent = song.name;

  const cover = getSequentialCover(index);
  coverImage.src = cover;
  coverImage.style.display = "block";
  coverImage.onerror = () => {
    coverImage.src = "default-cover.png";
  };

  progressBar.style.width = "0%";
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";

  isPlaying = false;
  playPauseIcon.src = "btn-play.png";

  renderPlaylist();
}

function playSong() {
  audio.play();
  playPauseIcon.src = "btn-pause.png";
  isPlaying = true;
}

function pauseSong() {
  audio.pause();
  playPauseIcon.src = "btn-play.png";
  isPlaying = false;
}

function handleFiles(files) {
  for (const file of files) {
    if (!file || !file.type.startsWith("audio/")) continue;
    const url = URL.createObjectURL(file);
    const fileName = file.name.replace(/\.[^/.]+$/, "");
    playlist.push({ name: fileName, url });
  }

  renderPlaylist();

  if (currentIndex === -1 && playlist.length > 0) {
    currentIndex = 0;
    loadSong(currentIndex);
  }
}

nextBtn.addEventListener("click", () => {
  if (playlist.length === 0) return;
  currentIndex = (currentIndex + 1) % playlist.length;
  loadSong(currentIndex);
  if (isPlaying) playSong();
});

prevBtn.addEventListener("click", () => {
  if (playlist.length === 0) return;
  currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
  loadSong(currentIndex);
  if (isPlaying) playSong();
});

playPauseBtn.addEventListener("click", () => {
  if (currentIndex === -1) {
    if (playlist.length === 0) return;
    currentIndex = 0;
    loadSong(currentIndex);
  }
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progress}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("ended", () => {
  nextBtn.click();
  if (playlist.length > 0) playSong();
});

progressBarContainer.addEventListener("click", (e) => {
  if (!audio.duration) return;
  const rect = progressBarContainer.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  audio.currentTime = ratio * audio.duration;
});

fileInput.addEventListener("change", function () {
  handleFiles(this.files);
});

addSongsBtn.addEventListener("click", () => fileInput.click());

dropArea.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropArea.classList.add("dragover");
});
dropArea.addEventListener("dragleave", () => {
  dropArea.classList.remove("dragover");
});
dropArea.addEventListener("drop", (e) => {
  e.preventDefault();
  dropArea.classList.remove("dragover");
  if (e.dataTransfer.files.length > 0) {
    handleFiles(e.dataTransfer.files);
  }
});

// Load the first song on start
if (playlist.length > 0) {
  currentIndex = 0;
  loadSong(currentIndex);
}
