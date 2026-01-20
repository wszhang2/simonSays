var buttonColours = ["red", "blue","green","yellow"];
var gamePattern=[];
var userClickedPattern=[];


// start the game
// detect when a keyboard key has been pressed then call nextSequence()
var start = false;
var level =0;
$(document).keypress(function(){
    if (!start){
        $("h1").text("Level "+level);
        nextSequence(); 
        start = true;
    }
})

// detect the button are clicked and trigger a handler function 
$(".btn").click(function(){
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);
    //play Sound when the button is clicked
    playSound(userChosenColour);
    animatePress(userChosenColour);
    checkAnswer(userClickedPattern.length-1);
    
})


function checkAnswer(currentLevel){
    if(gamePattern[currentLevel]===userClickedPattern[currentLevel]){
        console.log("success");
       if (userClickedPattern.length === gamePattern.length){

        //5. Call nextSequence() after a 1000 millisecond delay.
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }
    }
    else{
        console.log("wrong");
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);
        $("h1").text("Game Over,Press Any Key to Restart");
        startOver()
    }
}


//help function

function startOver(){
    level =0;
    gamePattern=[];
    start =false;
    
}

function nextSequence(){
    userClickedPattern=[];
    level = level+1;
    $("h1").text("Level "+level);
    // generate random numbers from 0-3
    var randomNumber = Math.floor(Math.random()*4);
    // choose the random color based on the random number
    var randomChosenColour = buttonColours[randomNumber];
    // add the game pattern 
    gamePattern.push(randomChosenColour);
    //animate the button randomly chosen 
    $("#"+randomChosenColour).fadeOut(100).fadeIn(100).fadeOut(100).fadeIn(100);
    playSound(randomChosenColour)
}


// function that play sound. 
function playSound(name){
    var buttonSound = new Audio("sounds/"+name+".mp3");
    buttonSound.play();
}

// function that add animate when button is pressed
function animatePress(currentColor){
    $("#"+currentColor).addClass("pressed");
    //3. use Google/Stackoverflow to figure out how you can use Javascript to remove the pressed class after a 100 milliseconds.
    setTimeout(function () {
    $("#" + currentColor).removeClass("pressed");
  }, 100);
}







