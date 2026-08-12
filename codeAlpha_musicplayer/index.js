image = document.querySelector(".move");
playBtn = document.querySelector(".play");
stopBtn = document.querySelector(".stop");
song = document.querySelector(".song");
progress= document.querySelector("#bar");
last = document.querySelector(".last");
backBtn = document.querySelector(".back")
forwardBtn = document.querySelector(".forward")
 songName = document.querySelector(".songname")
artist = document.querySelector(".artist");
autoBtn = document.querySelector(".autoplay");
currmusic = 0;
slider = document.querySelector("#volume-slider");
volumeBtn = document.querySelector(".volume-btn");
currTime = document.getElementById("currentTime");
durat = document.getElementById("duration");
playBtn.addEventListener("click",()=>{
    song.play();
playBtn.classList.add("hidden!");
stopBtn.classList.remove("hidden!");

image.classList.add("run");

})

stopBtn.addEventListener("click",() =>{
    song.pause();
stopBtn.classList.add("hidden!");
playBtn.classList.remove("hidden!");
image.classList.remove("run")
})



//set music function
const setMusic = (i) => {
    progress.value = 0;

    let music = songs[i];
currmusic=i;
song.src = music.path;
songName.innerHTML = `Song : ${music.name}`;
artist.innerHTML = `Artist : ${music.artist}`;
image.src = music.cover
}

//formatTime
function formatTime(time){
   const min = Math.floor(time / 60);
   const sec = Math.floor(time % 60);
   return `${min}: ${sec < 10 ? "0" : ""}${sec}`

}


//duration set
song.onloadedmetadata = function(){
      durat.textContent = formatTime(song.duration);
    progress.max = song.duration
    progress.value = song.currentTime;
    progress.currentTime = song.currentTime
  
}

setMusic(0);



//forward button
forwardBtn.addEventListener("click",()=>{
if(currmusic >= songs.length - 1)
    currmusic = 0;
else
    currmusic++;

setMusic(currmusic);
playBtn.click();

})



//backward button

backBtn.addEventListener("click",()=>{
if(currmusic <= 0)
    currmusic = songs.length - 1;
else
    currmusic--;

setMusic(currmusic);
playBtn.click();

})



//progress bar auto update
setInterval(()=>{
progress.value = song.currentTime;
currTime.textContent = formatTime(song.currentTime)
},300)

//drag and play song
progress.addEventListener("change",()=>{
    if(playBtn.classList.contains("hidden!")){
        song.play();
    }
    song.currentTime = progress.value;
    currTime.textContent = formatTime(song.currentTime);

})



//stop
song.addEventListener("ended",()=>{
if(!isAutoplay){
    song.pause();
    stopBtn.classList.add("hidden!");
playBtn.classList.remove("hidden!");
image.classList.remove("run");

}
})


//autoplay
isAutoplay = false;
autoBtn.addEventListener("click",()=>{
 isAutoplay = !isAutoplay;
autoBtn.classList.toggle("effect");
})

    song.addEventListener("ended",()=>{
        if(isAutoplay){
        currmusic = (currmusic + 1) % songs.length;
        setMusic(currmusic);
        song.play();
        }

    })

//volume
slider.addEventListener("input",()=>{
volumeBtn.classList.add("shrink");
setTimeout(()=>{
    volumeBtn.classList.remove("shrink");
},300)
song.volume = slider.value;
})


