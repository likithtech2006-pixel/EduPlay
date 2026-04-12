let cli=document.querySelectorAll(".inside");
let symbol="";
let count=0;
let winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];
let reset1=document.querySelector(".reset");
reset1.onclick=()=>{
    reset();
}
function reset(){
    cli.forEach((box)=>{
        box.innerText="";
    });
    symbol="";
    count=0;
}
function check(){
    for(let pattern of winPatterns){
    let [a,b,c] = pattern;
    if(
      cli[a].innerText !== "" &&
      cli[a].innerText === cli[b].innerText &&
      cli[b].innerText === cli[c].innerText
    ){
      alert(cli[a].innerText + " Wins!");
      reset();
    }
  }
  if(count===9){
        alert("match draw");
        reset();
    }
}
cli.forEach((box)=>{
    // box.addEventListener("click", () => {
    //     box.innerText = "X";
    // });
    box.onclick=()=>{
        if(box.innerText===""){
        if(symbol===""){
            box.innerText="X";
            box.style.color="red";
            symbol="X";
            count++;
            check();
        }
        else if(symbol==="X"){
            box.innerText="O";
            box.style.color="blue";
            count++;
            symbol="O";
            check();
        }
        else if(symbol==="O"){
            box.innerText="X";
            box.style.color="red";
            count++;
            symbol="X";
            check();
        }
    }
    else{
        alert("already entered");
    }
    };
});
