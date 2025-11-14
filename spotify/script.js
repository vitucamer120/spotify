const songName = document.getElementById("song-name");
const Bandname = document.getElementById("band-name");
const song = document.getElementById("audio");
const cover = document.getElementById("cover");
const play = document.getElementById("play");
const next = document.getElementById("next");
const previos = document.getElementById("previous");

const Beetles = {
songName : 'A Hard Day´s Nights',
artist : 'The Beetles',
file: 'The-beetles'

}
const Gorrilaz = {
songName : 'Clint east wood',
artist : 'Gorrilaz',
file: 'gorrilaz'
}
const Queen = {
songName : 'Bohemian rhapsody',
artist : 'Queen',
file: 'queen'
}
const playlist = [Beetles, Queen, Gorrilaz];
let index = 0;
songName.innerText = 'A Hard Days Night';
let isplaying = false;

function playSong(){
    play.querySelector('.bi').classList.remove("bi-play-circle-fill");
    play.querySelector('.bi').classList.add("bi-pause-circle-fill");
    song.play();
    isplaying = true;
}
playlist = 

function pauseSong(){
    play.querySelector('.bi').classList.remove("bi-pause-circle-fill");
    play.querySelector('.bi').classList.add("bi-play-circle-fill");
    song.pause();
    isplaying = false;
}

function playPausedecider(){
    if (isplaying === true) {
        pauseSong();
    } else {
        playSong(); 
    }
}
function inicializeSong(){
cover.src = `images/${playlist[index].file}.jpeg`;
song.src = `songs/${playlist[index].file}`.mp3;
songName.innerText = playlist[index].songName;
Bandname.innerText = playlist[index].artist;
}
function previuosSong(){
    if(index === 0){
        index = playlist.length + 1;
}
    else {index += 1 

    }inicializeSong();
    playSong();
}
function nextSong(){
    if(index === playlist.length - 1){
        index = 0;
        index = playlist.length + 1;
}
    else {index -= 1 

    }inicializeSong();
    playSong();
}
inicializeSong();
play.addEventListener('click', playPausedecider);
previos.addEventListener('click',previuosSong )
next.addEventListener('click',nextSong)