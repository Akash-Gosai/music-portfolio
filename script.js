const songs = [
{ title: "Original Song 1", description: "My first original composition.", file: "song1.mp3" },
{ title: "Cover Song - Arijit Singh", description: "A soulful cover.", file: "cover1.mp3" }
];


const videos = [
{ title: "Music Video 1", description: "My first video release.", file: "video1.mp4" },
{ title: "Live Performance", description: "Live show recording.", file: "video2.mp4" }
];


function loadSongs() {
const container = document.getElementById('songList');
songs.forEach(song => {
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = `<h3>${song.title}</h3><p>${song.description}</p><audio controls src="${song.file}"></audio>`;
container.appendChild(card);
});
}


function loadVideos() {
const container = document.getElementById('videoList');
videos.forEach(video => {
const card = document.createElement('div');
card.className = 'card';
card.innerHTML = `<h3>${video.title}</h3><p>${video.description}</p><video controls src="${video.file}"></video>`;
container.appendChild(card);
});
}


loadSongs();
loadVideos();