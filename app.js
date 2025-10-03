const nextBtn = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const movieList = ['videos/hero-1.mp4', 'videos/hero-2.mp4', 'videos/hero-3.mp4'];

let index = 0;
nextBtn.addEventListener('click', () => {
    index = (index + 1) % movieList.length;
    video.src = movieList[index];
    if (index === 3){
        index = -1;
    }
    video.play();
});