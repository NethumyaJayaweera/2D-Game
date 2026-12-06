function controller(event) {

    if (event.key == "Enter") {
        if(runWorker == 0){
            run();
            runSound.play();
            updateScore();
            moveBackground();
            // createFlame();
            flameLocation.forEach(createFlame);
        }
        
    }
    if (event.key == " ") {
        if(jumpWorker == 0){
            if(runWorker != 0){
                clearInterval(runWorker);
                jump();
                jumpSound.play();
            }           
        }
    }

}

var runImageNumber = 1;
var runWorker = 0;
var runSound = new Audio("run.mp3");
runSound.loop = true;


function run(){
  runWorker = setInterval(()=>{

    runImageNumber = runImageNumber + 1;

    if(runImageNumber == 9){
        runImageNumber = 1;
    }

    document.getElementById("boy").src = "run" + runImageNumber + ".png";


  },150);

}

var jumpImageNumber = 1;
var jumpWorker = 0;
var jumpMarginTop = 420;
var jumpSound = new Audio("jump.mp3");

function jump(){

    jumpWorker = setInterval(()=>{
       jumpImageNumber = jumpImageNumber + 1;

       if(jumpImageNumber < 8){
        jumpMarginTop = jumpMarginTop - 15;
        document.getElementById("boy").style.marginTop = jumpMarginTop + "px";
       }

       if(jumpImageNumber > 7){
        jumpMarginTop = jumpMarginTop + 15;
        document.getElementById("boy").style.marginTop = jumpMarginTop + "px";
       }

       if(jumpImageNumber == 13){
        jumpImageNumber = 1;
        clearInterval(jumpWorker);
        jumpWorker = 0;
        run();
        runSound.play();
       }

       document.getElementById("boy").src = "jump"+jumpImageNumber+".png";
    },100);

}

var score = 0;
var scoreWorker = 0;

function updateScore(){
    scoreWorker = setInterval(()=>{

        if(score == 1000){
            alert("You Won! Press Ok To Restart");
            window.location.reload();
        }

       score = score + 10;
       document.getElementById("score").innerHTML = score;
    },100);

}

var backgroundWorker = 0;
var backgroundPosition = 0;

function moveBackground(){

    backgroundWorker = setInterval(()=>{

        backgroundPosition = backgroundPosition - 10;

        document.getElementById("background").style.backgroundPositionX = backgroundPosition + "px";
    },50);

}

var deadImageNumber = 1;
var deadWorkwr = 0;
var deadSound = new Audio("dead.mp3");

function dead(){

    deadWorkwr = setInterval(()=>{

        deadImageNumber = deadImageNumber + 1;

        if(deadImageNumber == 11){
            deadImageNumber = 1;
            clearInterval(deadWorkwr);
            alert("Game Over! Press OK to Restart.");
            window.location.reload();
        }

        document.getElementById("boy").src = "dead"+deadImageNumber+".png";

    },100);

}

var flameLocation = [500,1000,2000];
var flameWorker = 0 ;

function createFlame(x){

    var i = document.createElement("img");
    i.src = "flame.gif";
    i.className = "flame";
    i.style.marginLeft = x + "px";

    document.getElementById("background").appendChild(i);

    flameWorker = setInterval(()=>{

        if(flameWorker !=0){
            x =  x - 10;
            i.style.marginLeft = x + "px";
        }

      if(x == 180){
        // alert("dead");
        if(jumpWorker == 0){
            clearInterval(runWorker);
            runSound.pause();
    
            clearInterval(backgroundWorker);
            clearInterval(scoreWorker);
    
            clearInterval(flameWorker);
            flameWorker = 0;
    
            dead();
            deadSound.play();
        }        
      }

    },50);

}