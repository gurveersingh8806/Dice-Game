var randomNum1 = Math.random()*6;
randomNum1 = Math.floor(randomNum1)+1;

var randomImage1 = "dice" + randomNum1 + ".png";

document.getElementsByClassName("img1")[0].src  = randomImage1;

var randomNum2 = Math.random()*6;
randomNum2 = Math.floor(randomNum2) + 1;

var randomImage2 = "dice" + randomNum2 + ".png";

document.getElementsByClassName("img2")[0].src = randomImage2;

if(randomNum1 > randomNum2){
  document.querySelector("h1").innerHTML = " 🚩Player 1 Wins !!! ";
}else if (randomNum1  < randomNum2) {
  
  document.querySelector("h1").innerHTML = "Player 2 Wins !!! 🚩" ;
}else{
  document.querySelector("h1").innerHTML = "Try Again ... ";
}
