let pauseBtn = document.querySelector(".box .buttons i:nth-child(2)")
let range = document.querySelector(".box input")
let music = document.querySelector(".box audio")

range.value = 0
music.onloadedmetadata = function(params) {
    range.max = music.duration;
    range.value = music.currentTime
}
function playMusic(params) {
    // music.play();
    if(music.paused){
        music.play();
        pauseBtn.className = "ri-pause-line"
    }else{
        music.pause();
        pauseBtn.className = "ri-play-large-fill"
    }

    if(music.play()){
    setInterval(() => {
        range.value = music.currentTime;
    }, 500);
}

}

music.onended = function () {
    pauseBtn.className = "ri-play-large-fill";
};

range.onchange = function (params) {
    music.play();
    music.currentTime = range.value;
}

pauseBtn.addEventListener('click',()=>{
    playMusic();
})

