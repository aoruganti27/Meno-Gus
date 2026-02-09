var canvas = document.getElementById("starfield");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

var context = canvas.getContext("2d");
var stars = 500;
var colorrange = [0, 60, 240];
var starArray = [];

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Initialize stars with random opacity values
for (var i = 0; i < stars; i++) {
    var x = Math.random() * canvas.offsetWidth;
    var y = Math.random() * canvas.offsetHeight;
    var radius = Math.random() * 1.2;
    var hue = colorrange[getRandom(0, colorrange.length - 1)];
    var sat = getRandom(50, 100);
    var opacity = Math.random();
    starArray.push({ x, y, radius, hue, sat, opacity });
}

var frameNumber = 0;
var opacity = 0;
var secondOpacity = 0;
var thirdOpacity = 0;
var congratsOpacity = 0;
var showCongrats = false;

var baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);

/// Audio control
const backgroundMusic = document.getElementById("backgroundMusic");
const muteButton = document.getElementById("muteButton");
let isMuted = false;
let musicStarted = false;

// Load and prepare audio
backgroundMusic.volume = 0.5; // 50% volume

// Function to start music
function startMusic() {
    if (!musicStarted) {
        backgroundMusic.play()
            .then(() => {
                console.log("Music started successfully!");
                musicStarted = true;
                muteButton.style.opacity = "1";
            })
            .catch(error => {
                console.error("Audio playback failed:", error);
                // On error, try again on any click
                document.body.addEventListener('click', function retry() {
                    backgroundMusic.play().then(() => {
                        musicStarted = true;
                        console.log("Music started on retry!");
                    });
                    document.body.removeEventListener('click', retry);
                }, { once: true });
            });
    }
}

// Start music on page interactions
window.addEventListener('load', () => {
    // Try immediate play
    startMusic();
});

// Backup: start on first click/touch anywhere
document.addEventListener('click', startMusic, { once: true });
document.addEventListener('touchstart', startMusic, { once: true });

// Mute button functionality
muteButton.addEventListener("click", (e) => {
    e.stopPropagation(); // Prevent triggering other click events
    
    console.log("Mute button clicked");
    
    // Start music if not started
    if (!musicStarted) {
        startMusic();
        return;
    }
    
    // Toggle mute/unmute
    if (isMuted) {
        backgroundMusic.muted = false;
        muteButton.textContent = "🔊";
        muteButton.title = "Click to mute";
        isMuted = false;
        console.log("Music unmuted");
    } else {
        backgroundMusic.muted = true;
        muteButton.textContent = "🔇";
        muteButton.title = "Click to unmute";
        isMuted = true;
        console.log("Music muted");
    }
});



function drawStars() {
    for (var i = 0; i < stars; i++) {
        var star = starArray[i];

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, 360);
        context.fillStyle = "hsla(" + star.hue + ", " + star.sat + "%, 88%, " + star.opacity + ")";
        context.fill();
    }
}

function updateStars() {
    for (var i = 0; i < stars; i++) {
        if (Math.random() > 0.99) {
            starArray[i].opacity = Math.random();
        }
    }
}

// Yes button handler
yesButton.addEventListener("click", () => {
    // Hide both buttons
    yesButton.style.display = "none";
    noButton.style.display = "none";
    
    // Show congratulations message
    showCongrats = true;
    congratsOpacity = 0;
    
    // Show and fade in the image
    const valentineImage = document.getElementById("valentineImage");
    valentineImage.style.display = "block";
    setTimeout(() => {
        valentineImage.style.opacity = "1";
    }, 500);  // Delay for smooth transition
});

// No button - runs away from cursor
noButton.addEventListener("mouseover", () => {
    moveNoButton();
});

noButton.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveNoButton();
});

function moveNoButton() {
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
    noButton.style.transform = "none"; // Remove centering transform
}

function drawTextWithLineBreaks(lines, x, y, fontSize, lineHeight) {
    lines.forEach((line, index) => {
        context.fillText(line, x, y + index * (fontSize + lineHeight));
    });
}

function drawText() {
    var fontSize = Math.min(30, window.innerWidth / 24);
    var lineHeight = 8;

    context.font = fontSize + "px Comic Sans MS";
    context.textAlign = "center";
    
    // glow effect
    context.shadowColor = "rgba(228, 67, 87, 1)";
    context.shadowBlur = 8;
    context.shadowOffsetX = 0;
    context.shadowOffsetY = 0;

    // Show congratulations message if yes was clicked
    if (showCongrats) {
        context.fillStyle = `rgba(228, 67, 87, ${congratsOpacity})`;
        
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["Congratulations!", "You are my Valentine! 💕"], canvas.width / 2, canvas.height / 2 - 150, fontSize + 10, lineHeight);
        } else {
            context.font = (fontSize + 10) + "px Comic Sans MS";
            context.fillText("Congratulations, you are my Valentine! 💕", canvas.width/2, canvas.height/2 - 180);
        }
        
        if (congratsOpacity < 1) {
            congratsOpacity = congratsOpacity + 0.02;
        }
        
        // Reset shadow and return
        context.shadowColor = "transparent";
        context.shadowBlur = 0;
        context.shadowOffsetX = 0;
        context.shadowOffsetY = 0;
        return;
    }


    // Reduced frame timings by ~45 frames (0.75 seconds at 60fps)
    if(frameNumber < 175){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("everyday day I cannot believe how lucky I am", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity + 0.01;
    }
    if(frameNumber >= 175 && frameNumber < 380){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("everyday day I cannot believe how lucky I am", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 380){
        opacity = 0;
    }
    if(frameNumber > 380 && frameNumber < 585){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;

        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["amongst trillions and trillions of stars,", "over billions of years"], canvas.width / 2, canvas.height / 2 - 20, fontSize, lineHeight);
        } else {
            context.fillText("amongst trillions and trillions of stars, over billions of years", canvas.width/2, canvas.height/2 - 20);
        }

        opacity = opacity + 0.01;
    }
    if(frameNumber >= 585 && frameNumber < 790){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        
        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["amongst trillions and trillions of stars,", "over billions of years"], canvas.width / 2, canvas.height / 2 - 20, fontSize, lineHeight);
        } else {
            context.fillText("amongst trillions and trillions of stars, over billions of years", canvas.width/2, canvas.height/2 - 20);
        }

        opacity = opacity - 0.01;
    }

    if(frameNumber == 790){
        opacity = 0;
    }
    if(frameNumber > 790 && frameNumber < 995){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("to be alive, and to get to spend this time with you", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity + 0.01;
    }
    if(frameNumber >= 995 && frameNumber < 1200){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("to be alive, and to get to spend this time with you", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 1200){
        opacity = 0;
    }
    if(frameNumber > 1200 && frameNumber < 1405){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("is so incredibly, unfathomably unlikely", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity + 0.01;
    }
    if(frameNumber >= 1405 && frameNumber < 1610){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;
        context.fillText("is so incredibly, unfathomably unlikely", canvas.width/2, canvas.height/2 - 20);
        opacity = opacity - 0.01;
    }

    if(frameNumber == 1610){
        opacity = 0;
    }
    if(frameNumber > 1610 && frameNumber < 1815){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;

        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["and yet here I am to get the impossible", "chance to get to know you"], canvas.width / 2, canvas.height / 2 - 20, fontSize, lineHeight);
        } else {
            context.fillText("and yet here I am to get the impossible chance to get to know you", canvas.width/2, canvas.height/2 - 20);
        }

        opacity = opacity + 0.01;
    }
    if(frameNumber >= 1815 && frameNumber < 2020){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;

        if (window.innerWidth < 600) {
            drawTextWithLineBreaks(["and yet here I am to get the impossible", "chance to get to know you"], canvas.width / 2, canvas.height / 2 - 20, fontSize, lineHeight);
        } else {
            context.fillText("and yet here I am to get the impossible chance to get to know you", canvas.width/2, canvas.height/2 - 20);
        }
        
        opacity = opacity - 0.01;
    }

    if(frameNumber == 2020){
        opacity = 0;
    }
    
    // First section: "You are the best Meno..."
    if(frameNumber > 2020 && frameNumber < 99999){
        context.fillStyle = `rgba(228, 67, 87, ${opacity})`;

        if (window.innerWidth < 600) {
            // Mobile: match desktop proportions
            var mobileFontSize = Math.min(20, window.innerWidth / 24);
            context.font = mobileFontSize + "px Comic Sans MS";
            drawTextWithLineBreaks(
                ["You are the best Meno,", "more than all the time and space", "in the universe can contain"], 
                canvas.width / 2, 
                canvas.height / 2 - 120,  // Moved up for more space
                mobileFontSize, 
                10
            );
        } else {
            context.fillText("You are the best Meno, more than all the time and space in the universe can contain", canvas.width/2, canvas.height/2 - 60);
        }

        if (opacity < 1) {
            opacity = opacity + 0.01;
        }
    }
    
    // Second section: "Thank you for making me..."
    if(frameNumber >= 2225 && frameNumber < 99999){
        context.fillStyle = `rgba(228, 67, 87, ${secondOpacity})`;

        if (window.innerWidth < 600) {
            var mobileFontSize = Math.min(20, window.innerWidth / 24);
            context.font = mobileFontSize + "px Comic Sans MS";
            drawTextWithLineBreaks(
                ["Thank you for making me", "the luckiest person in the world"], 
                canvas.width / 2, 
                canvas.height / 2 - 20,  // More space from first section
                mobileFontSize, 
                10
            );
        } else {
            context.fillText("Thank you for making me the luckiest person in the world", canvas.width/2, canvas.height/2 + 10);
        }

        if (secondOpacity < 1) {
            secondOpacity = secondOpacity + 0.01;
        }
    }

    // Third section: "Will you be my Valentine?"
    if(frameNumber >= 2430 && frameNumber < 99999){
        context.fillStyle = `rgba(228, 67, 87, ${thirdOpacity})`;
        
        if (window.innerWidth < 600) {
            var mobileFontSize = Math.min(20, window.innerWidth / 24);
            context.font = mobileFontSize + "px Comic Sans MS";
            context.fillText("Will you be my Valentine? <3", canvas.width/2, canvas.height/2 + 70);  // More space from second section
        } else {
            context.fillText("Will you be my Valentine? <3", canvas.width/2, canvas.height/2 + 100);
        }
        
        if (thirdOpacity < 1) {
            thirdOpacity = thirdOpacity + 0.01;
        }

        // Show the Yes and No buttons
        yesButton.style.display = "block";
        noButton.style.display = "block";
    }

     // Reset the shadow effect after drawing the text
     context.shadowColor = "transparent";
     context.shadowBlur = 0;
     context.shadowOffsetX = 0;
     context.shadowOffsetY = 0;
}




function draw() {
    context.putImageData(baseFrame, 0, 0);

    drawStars();
    updateStars();
    drawText();

    if (frameNumber < 99999) {
        frameNumber++;
    }
    window.requestAnimationFrame(draw);
}

window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    baseFrame = context.getImageData(0, 0, window.innerWidth, window.innerHeight);
});

window.requestAnimationFrame(draw);
