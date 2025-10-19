function animateProgressBar(progressBar , duration){
    let progress=0;
    const increment = 1 / duration*100;
    
    const interval = setInterval(() => {
        progress += increment;

        progressBar.style.width = '${progress}%' ;

        if(progress >= 30){
            clearInterval(interval);
        }
    
    }, 10);
}

const progressBar = document.querySelector('.progress');
animateProgressBar(progressBar , 2000);