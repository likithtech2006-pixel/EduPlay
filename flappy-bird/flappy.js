const game = document.querySelector(".outer_box");
const countPara=document.querySelector(".count");
const gameOver=document.createElement("div");
let x=0;
let highScore=0;
let gameOverShowed=false;
const hs={
    highScore:0
}
// localStorage.setItem('flappyHighScore',JSON.stringify(hs)); 
// if(highScore===null){
//     highScore=0;
// }
// else{
//     highScore=JSON.parse(highScore);
// }
game_state="";

let count=0;
const bird=document.querySelector("#bird");
const body=document.querySelector("body");
let containerHeight=game.clientHeight;
let containerWidth=game.clientWidth;
const start=document.createElement("div");
if(game_state===""){
    start.classList.add("pressAnythingToContinue");
    start.innerHTML=
    `<img src="press anything image.png" alt="press anything">`;
    game.appendChild(start);
    // body.addEventListener('keydown',()=>{
        
    // });   
}
function animate(){
    if(game_state==="playing"){
        x-=2;
        game.style.backgroundPositionX=x+"px";
    }
    requestAnimationFrame(animate);
}
animate();
// console.log(birdRect.left);
let y = 300; 
// let x1=200;
let velocity=0;
let gravity=0.5;
let jump=-8;
let pipes=[];

body.addEventListener('keydown',(event)=>{
    if(game_state==="playing"){
        if(event.key===" "){
            // console.log("space pressed");
            velocity=jump;
        }
    }
    if(game_state==="notplaying"){
        if(event.key==="Enter"){
            // game_state="playing";
            // y=300;
            // velocity=0;
            // gravity=0.5;
            // jump=-8; 
            restart();
        }
    }
    if(game_state===""){
        game_state="playing";
        start.remove();
    }
});

body.addEventListener('click',()=>{
    if(game_state==="playing"){
        // console.log("space pressed");
        velocity=jump;
    }
    if(game_state===""){
        game_state="playing";
        start.remove();
    }
});

function gameLoop(){
    if(game_state==="playing"){
        velocity += gravity;
        y += velocity;
        // x1+=2;
        bird.style.top = y + "px";
        // bird.style.left=x1+"px";
        // console.log(y);
        if(y>=containerHeight-65){
            game_state="notplaying";
        //     gameOver.classList.add("gameOver_container");
        // gameOver.innerHTML=
        // `
        // <img src="gameOver.png" alt="gameOver">
        // <div class="gameOver">
        
        // </div>
        // <button class="play">Play</button>`;
        // game.appendChild(gameOver);
        if(!gameOverShowed){
            showGameOver();
            gameOverShowed=true;
        }
        game_state="notplaying";
            bird.src="dead flappy bird red.png";
            velocity=0;
        }
        movPipe();
    }
    // else{
    //     gameOver.classList.add("gameOver_container");
    //     gameOver.innerHTML=
    //     `<div class="gameOver">
    //         <img src="gameOver.png" alt="gameOver">
    //         <button class="play">Play</button>
    //     </div>`;
    //     game.appendChild(gameOver);
    //     game_state="notplaying";
    // }
    requestAnimationFrame(gameLoop);
}
let spawnTimer=0;
let spawnDelay=2500;

function movPipe(){
    spawnTimer+=16;
    if(spawnTimer>spawnDelay){
        spawnPipe();
        spawnTimer=0;
    }
    for(let i=0;i<pipes.length;i++){
        const birdRect = bird.getBoundingClientRect();
        const pipeRect = pipes[i].top.getBoundingClientRect();
        const gameRect=game.getBoundingClientRect();

        const gapTop=pipeRect.top+pipes[i].gapY;
        const gapBottom=pipeRect.top+pipes[i].bottomHeight;

        const horizontalPadding=0.15*birdRect.width;
        const verticalPadding=0.20*birdRect.height;
        const birdLeft=birdRect.left+horizontalPadding;
        const birdRight=birdRect.right-horizontalPadding;
        const birdTop=birdRect.top+verticalPadding;
        const birdBottom=birdRect.bottom-verticalPadding;
        
        pipeWidth=pipeRect.width;
        const birdX=birdLeft-gameRect.left;    
        pipes[i].x-=2;
        if((birdRight>pipeRect.left && birdLeft<pipeRect.right)){
            if(birdTop<gapTop || birdBottom>gapBottom){
                game_state="notplaying";
                if(!gameOverShowed){
                    showGameOver();
                    gameOverShowed=true;
                }
                if(birdTop<gapTop){
                    pipes[i].top.style.backgroundColor="red";
                    bird.src="dead flappy bird red.png";
                }
                else{
                    pipes[i].bottom.style.backgroundColor="red";
                    bird.src="dead flappy bird red.png";
                }
            }
        }
        if((pipes[i].x)+(pipeWidth/2)<birdX && !(pipes[i].scored)){
            count++;
            let compare=getLocalStorage();
            // console.log(compare);
            if(compare<count){
                bird.src="redflappy bird.png";
                countPara.style.color="greenyellow";
            }
            countPara.innerHTML=`${count}`;
            pipes[i].scored=true;
        }
        pipes[i].top.style.left=pipes[i].x+"px";
        pipes[i].bottom.style.left=pipes[i].x+"px";
        if(pipes[i].x<-80){
            pipes[i].top.remove();
            pipes[i].bottom.remove();
            pipes.splice(i,1);
            i--;
        }
    }
}
gameLoop();
let gapY=0;
let gapHeight=0;
let bottomHeight=0;
function spawnPipe(){
    const topPipe=document.createElement("div");
    const bottomPipe=document.createElement("div");
    topPipe.classList.add("pipe","top");
    bottomPipe.classList.add("pipe","bottom");
    gapHeight=160;
    gapY=Math.random()*(containerHeight-gapHeight-200)+100;
    // console.log(gapY);
    // gapHeight=Math.random()*(containerHeight-gapHeight-200)+100;
    // console.log(gapHeight);
    topPipe.style.height=gapY+"px";
    countFlag=false;
    bottomPipe.style.height=(containerHeight-gapY-gapHeight)+"px";
    bottomHeight=(gapY+gapHeight);
    // console.log(bottomHeight);
    // topPipe.style.left=containerHeight+"px";
    // bottomPipe.style.left=containerHeight+"px";
    game.appendChild(topPipe);
    game.appendChild(bottomPipe);

    pipes.push({
        x: containerWidth,
        // x: containerHeight,
        gapY:gapY,
        top: topPipe,
        scored:false,
        bottomHeight: bottomHeight,
        bottom: bottomPipe
    });
}


function restart(){
    for(let i=0;i<pipes.length;i++){
        pipes[i].top.remove();
        pipes[i].bottom.remove();
    }
    pipes=[];
    count=0;
    countPara.innerHTML=`${count}`;
    bird.style.backgroundColor="transparent";
    spawnTimer=0;

    game_state="playing";
    bird.src="flappy-bird.png";
    y=300;
    velocity=0;
    gravity=0.5;
    gameOver.remove();
    jump=-8;
    gameOverShowed=false;
    countPara.style.color="white";  
}


function showGameOver(){
    let saved=getLocalStorage();
    let hs;
    gameOver.classList.add("gameOver_container","show");
    if(count>saved){
        localStorage.setItem('flappyHighScore',JSON.stringify({highScore: count}));
    
    gameOver.innerHTML=
    `
   <img src="gameOver.png" alt="gameOver">
    <div class="gameOver">
    <img src="ripBird.png" id="bird1" alt="gameOver">
    <pre>Score  
${count}
<a style="background-color:red;">New</a> High Score 
${getLocalStorage()}
</pre>
    </div>
    <button class="play">Play Again</button>
    <button class="chs">Clear High Score And Play Again</button>`;
}
else{
    gameOver.innerHTML=
    `
   <img src="gameOver.png" alt="gameOver">
    <div class="gameOver">
    <img src="ripBird.png" id="bird1" alt="gameOver">
    <pre>Score  
${count}
High Score 
${getLocalStorage()}
</pre>
    </div>
    <button class="play">Play Again</button>
    <button class="chs">Clear High Score And Play Again</button>`;
}
    game.appendChild(gameOver);
    const playButton=gameOver.querySelector(".play");
    playButton.addEventListener("click",()=>{
        restart();
    });
    const chsButton=gameOver.querySelector(".chs");
    chsButton.addEventListener("click",()=>{
        localStorage.setItem('flappyHighScore',JSON.stringify({highScore: 0}));
        restart();
    });
}


function getLocalStorage(){
    let highScore=JSON.parse(localStorage.getItem('flappyHighScore'));
    return highScore.highScore;
}

