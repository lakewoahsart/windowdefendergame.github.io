//canvas centering
var cnv;
//player color
let bytePallete = 0;

//score
let score = 0;
let prevScore = 0;

//hit amt
let hit = 0;

//player ball start pos
let playerballx = 800;
let playerbally = 400;

//bullet spawn pos
//left bullet spawn pos
let leftbulletsmallx = 0;
let leftbulletsmally = 400;

//right bullet spawn pos
let rightbulletsmallx = 800;
let rightbulletsmally = 400;

//down bullet spawn pos
let downbulletsmallx = 400;
let downbulletsmally = 800;

//up bullet spawn pos
let upbulletsmallx = 400;
let upbulletsmally = -200;

//player ball start pos
let playerballsize = 80;


//speed of ball movement
let dx = 10;
let dy = 10;

//directional bullet placements
//left side bullets
let leftbmovex = 2;
//right side bullets
let rightbmovex = 1;
//upbullets
let upbmovey = 2;
//downbullets
let downbmovey = 1;

//boss direction
let bossDir = 1;
let directionals = [1, 2, 3, 4];
let lvlOneSpeeds = [2, 3, 4];
let lvlTwoSpeeds = [3, 4, 5];
let lvlThreeSpeeds = [6, 8, 10];

//set level
let gameState = "INTRO";
let prevGameState = "0";
let cutsceneFrame = 1;
//assets
let dmg;
let block;
let winFont;


//preload sprite images
function preload() {
  //windowsPixel = loadFont('W95F.ttf');
  //byte assets
  byteidle = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/bytesprite_idle.png');
  byteup = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/bytesprite_up.png');
  bytedown = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/bytesprite_down.png');
  byteright = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/bytesprite_right.png');
  byteleft = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/bytesprite_left.png');

  tetobyteidle = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/0401/bytesprite_idle.png');
  tetobyteup = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/0401/bytesprite_up.png');
  tetobytedown = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/0401/bytesprite_down.png');
  tetobyteright = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/0401/bytesprite_right.png');
  tetobyteleft = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/0401/bytesprite_left.png');

  megabyteidle = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/21XX/bytesprite_idle.png');
  megabyteup = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/21XX/bytesprite_up.png');
  megabytedown = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/21XX/bytesprite_down.png');
  megabyteright = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/21XX/bytesprite_right.png');
  megabyteleft = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/21XX/bytesprite_left.png');

  ironbyteidle = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/XIII/bytesprite_idle.png');
  ironbyteup = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/XIII/bytesprite_up.png');
  ironbytedown = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/XIII/bytesprite_down.png');
  ironbyteright = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/XIII/bytesprite_right.png');
  ironbyteleft = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/byte/ingame/palletes/XIII/bytesprite_left.png');

  //virus assets
  antivirus = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/antivirus/ingame/antivirus.png');
  antivirusred = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/antivirus/ingame/antivirus_red.png');
  antivirusblue = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/antivirus/ingame/antivirus_blue.png');

  //bkgnd
  startbkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/startbkgnd.png');
  lvl1bkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/lvl1bkgnd.png');
  lvl2bkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/lvl2bkgnd.png');
  lvl3bkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/lvl3bkgnd.png');
  gameoverbkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/gameover.png');
  pausebkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/pause.png');
  winbkgnd = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/bkgnd/win.png');


  //cutscene
  cutscene1 = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/cutscene/cutscene1.png');
  cutscene2 = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/cutscene/cutscene2.png');
  cutscene3 = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/cutscene/cutscene3.png');
  cutscene4 = loadImage('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/cutscene/cutscene4.png');

  soundFormats('mp3');
  dmg = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/hit.mp3');
  block = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/block.mp3');
  teto = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/teto_htmlove.mp3');

  ironselect = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/ironselect.wav');
  mmxselect = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/mmxselect.wav');
  tetoselect = loadSound('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/sounds/tetoselect.mp3');

  ironselect.setVolume(0.5);
  mmxselect.setVolume(0.5);
  tetoselect.setVolume(0.5);
  block.setVolume(0.5);
  dmg.setVolume(0.3);
  teto.setVolume(0.1);

  winFont = loadFont('https://lakewoahsart.github.io/windowdefendergame.github.io/assets/W95F.ttf')

}

function centerCanvas() {
  var winx = (windowWidth - width) / 2;
  var winy = (windowHeight - height) / 2;
  cnv.position(winx, winy);
}
function setup() {
  cnv = createCanvas(800, 800);
  centerCanvas();
}

//initialization
function draw() {
  textFont(winFont);
  if (gameState == "INTRO") {
    introCut();
  }
  if (gameState == "MENU") {
    menuButton();
    stroke(0, 255, 192, 180);
    strokeWeight(10);
    textSize(70);
    fill('white');
    text(("-=WINDOWDEFENDER=-"), 40, 250);

    image(byteup, 320, 300, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteup, 320, 300, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteup, 320, 300, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteup, 320, 300, 150, 175);
    }

    textSize(40);
    noStroke();
    fill('black');
    text(("click to start!"), 300, 500);
    text(("Previous Score: " + prevScore), 265, 550);

  }
  if (gameState == "L1") {
    levelOne();
    textSize(40);
    stroke('white');
    strokeWeight(10);
    fill('black');
    text(("Score: " + score), 10, 40);
    text(("Hit: " + hit), 10, 80);
    text(("PAUSE: P"), 10, 790);

  }
  if (gameState == "L2") {
    levelTwo();
    textSize(40);
    stroke('white');
    strokeWeight(10);
    fill('black');
    text(("Score: " + score), 10, 40);
    text(("Hit: " + hit), 10, 80);
    text(("PAUSE: P"), 10, 790);

  }
  if (gameState == "L3") {
    levelThree();
    textSize(40);
    stroke('white');
    strokeWeight(10);
    fill('black');
    text(("Score: " + score), 10, 40);
    text(("Hit: " + hit), 10, 80);
    text(("PAUSE: P"), 10, 790);
  }
  if (hit >= 10 || gameState == "WIN") {
    gameState = "WIN";
    text(("Gamestate: " + gameState), 400, 700);
    winScreen();
  }
  if (gameState == "PAUSE") {
    pauseScreen();
    textSize(60);
    text(("PAUSED"), 290, 225);
    textSize(40);
    text(("CURRENT LEVEL: " + prevGameState), 230, 320);
    text(("CURRENT SCORE: " + score), 230, 390);
    text(("PREVIOUS SCORE: " + prevScore), 230, 455);
    text(("RESUME GAME: R "), 245, 530);
  }
}
//intro cutscene
function introCut() {
  textSize(40);
  textFont(winFont);
  if (cutsceneFrame == 1) {
    image(cutscene1, 0, 0, 800, 800);
    text(("click to progress =>"), 250, 780);
  } else if (cutsceneFrame == 2) {
    image(cutscene2, 0, 0, 800, 800);
    text(("click to progress =>"), 250, 780);
  } else if (cutsceneFrame == 3) {
    image(cutscene3, 0, 0, 800, 800);
    strokeWeight(10);
    stroke('white');
    text(("click to progress =>"), 250, 780);
  } else if (cutsceneFrame == 4) {
    image(cutscene4, 0, 0, 800, 800);
    stroke('white');
    strokeWeight(10);
    text(("ANTIVIRUS:   MALWARE DETECTED!"), 100, 100);
    text(("click to progress =>"), 250, 780);
  } else if (cutsceneFrame >= 5) {
    gameState = "MENU";
  }
}

function menuButton() {
  image(startbkgnd, 0, 0, 800, 800);
  if (cutsceneFrame >= 6) {
    gameState = "L1";
    //reset values for new playthrough
    //set score
    score = 0;
    hit = 0;
    //set movements
    //left side bullets
    leftbmovex = 2;
    //right side bullets
    rightbmovex = 1;
    //upbullets
    upbmovey = 2;
    //downbullets
    downbmovey = 1;
    playerballx = 800;
    playerbally = 400;

    leftbulletsmallx = 0;
    leftbulletsmally = 400;

    //right bullet spawn pos
    rightbulletsmallx = 800;
    rightbulletsmally = 400;

    //down bullet spawn pos
    downbulletsmallx = 400;
    downbulletsmally = 800;

    //up bullet spawn pos
    upbulletsmallx = 400;
    upbulletsmally = -200;

    teto.play();
  }
}
//first level function
function levelOne() {
  text(("gamestate: " + gameState), 250, 420);
  image(lvl1bkgnd, 0, 0, 800, 800);
  //establish mouse distance from ball
  var distToBall = dist(playerballx, playerbally, mouseX, mouseY);

  //summon bullet ball
  image(antivirus, leftbulletsmallx - 74, leftbulletsmally - 65, 200, 200);

  if (score >= 15) {
    image(antivirusred, rightbulletsmallx - 72, rightbulletsmally - 65, 200, 200);
  }

  //movement of the balls
  //bounce ball
  playerballx = playerballx + dx;
  //left bullet movement
  leftbulletsmallx = leftbulletsmallx + leftbmovex;
  if (leftbulletsmallx >= 1000) {
    leftbulletsmallx = -900;
  }

  //right bullet movement
  if (score >= 15) {
    rightbulletsmallx = rightbulletsmallx - rightbmovex;
  }
  if (rightbulletsmallx <= -1000) {
    rightbulletsmallx = 900;
  }


  //ball bounce if hit edges or mouse
  if (playerballx > width || playerballx < 0 /*|| distToBall < playerballsize/2*/) {
    dx = dx * -1;
    playerballx + 100;
  }
  //ball bounce if hits top or bottom of screen
  if (playerbally > width || playerbally < 0) {
    dy = dy * -1;
    playerbally + 10;
  }
  //player hit conditions, lose score and move ball
  if (rightbulletsmallx == 500) {
    score = score - 5;
    rightbulletsmallx = 1000;
    hit = hit + 1;
    dmg.play();
  }
  if (leftbulletsmallx == 300) {
    score = score - 5;
    leftbulletsmallx = -1000;
    hit = hit + 1;
    dmg.play();
  }
  if (upbulletsmally >= 300) {
    score = score - 5;
    upbulletsmally = -1000;
    hit = hit + 1;
    dmg.play();
  }
  if (downbulletsmally == 500) {
    score = score - 5;
    upbulletsmally = 1000;
    hit = hit + 1;
    dmg.play();
  }
  //player block control systems 
  //block left
  var distToleftshield = dist(playerballx, playerbally, 300, 390);
  var leftdistToleftshield = dist(leftbulletsmallx, leftbulletsmally, 300, 390);
  //if left arrow held, block left
  if (keyIsDown(LEFT_ARROW) === true && !keyIsDown(RIGHT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 300, 300, 475);
    image(byteleft, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteleft, 330, 325, 150, 175);
    }

    //bounce bouncy
    if (distToleftshield < playerballsize / 2) {
      dx = dx * -1;
      //if clipping shield move
      playerballx = playerballx - 25;
    }
    //block and score
    if (leftdistToleftshield < playerballsize / 2) {
      leftbulletsmallx = 0;
      score = score + 2;
      leftbmovex = random(lvlOneSpeeds);
      block.play();
    }
    //block right
  } else if (keyIsDown(RIGHT_ARROW) === true && !keyIsDown(LEFT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    var distTorightshield = dist(playerballx, playerbally, 500, 375);
    var rightdistTorightshield = dist(rightbulletsmallx, rightbulletsmally, 500, 375);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(500, 300, 500, 475);
    //pallete
    image(byteright, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteright, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteright, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteright, 330, 325, 150, 175);
    }

    if (distTorightshield < playerballsize / 2) {
      dx = dx * -1;
      //if clipping shield move
      playerballx = playerballx + 25;
    }
    //block and score
    if (rightdistTorightshield < playerballsize / 2) {
      rightbulletsmallx = 900;
      score = score + 2;
      rightbmovex = random(lvlOneSpeeds);
      block.play();
    }
    //block up
  } else if (keyIsDown(UP_ARROW) === true && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToUpShield = dist(playerballx, playerbally, 350, 400);
    var upDistToUpShield = dist(upbulletsmallx, upbulletsmally, 400, 250);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 250, 500, 250);
    image(byteup, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteup, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteup, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteup, 330, 325, 150, 175);
    }

    if (distToUpShield < playerballsize / 2) {
      dy = dy * -1;
      //if clipping shield move
      playerballx = playerballx + 25;
    }
    //block and score
    if (upDistToUpShield < playerballsize / 2) {
      upbulletsmally = -1000;
      score = score + 10;
      block.play();
    }
    //block down
  } else if (keyIsDown(DOWN_ARROW) === true && !keyIsDown(UP_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToDownShield = dist(playerballx, playerbally, 350, 400);
    var downDistToDownShield = dist(downbulletsmallx, downbulletsmally, 400, 550);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 550, 500, 550);
    image(bytedown, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobytedown, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabytedown, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbytedown, 330, 325, 150, 175);
    }


    if (distToDownShield < playerballsize / 2) {
      dy = dy * -1;
      //if clipping shield move
      playerballx = playerballx + 25;

    }

  } else if (!keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    //idle
    image(byteidle, 325, 325, 150, 180);
    if (bytePallete == 1) {
      image(tetobyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 2) {
      image(megabyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 3) {
      image(ironbyteidle, 325, 325, 150, 180);
    }
  }
  //if score is 40, transition to level 2
  if (score >= 40) {
    gameState = "L2";
  }
}

function levelTwo() {
  image(lvl2bkgnd, 0, 0, 800, 800);


  //establish mouse distance from ball
  var distToBall = dist(playerballx, playerbally, mouseX, mouseY);


  //summon bullet ball
  fill('green');
  image(antivirus, leftbulletsmallx - 74, leftbulletsmally - 65, 200, 200);

  if (score >= 15) {
    fill('red');
    image(antivirusred, rightbulletsmallx - 72, rightbulletsmally - 65, 200, 200);
  }
  if (score >= 59) {
    fill('blue');
    image(antivirusblue, upbulletsmallx - 72, upbulletsmally - 65, 200, 200);

  }

  //movement of the balls
  //bounce ball
  playerballx = playerballx + dx;
  //left bullet movement
  leftbulletsmallx = leftbulletsmallx + leftbmovex;
  if (leftbulletsmallx >= 1000) {
    leftbulletsmallx = -900;
  }

  //right bullet movement
  if (score >= 15) {
    rightbulletsmallx = rightbulletsmallx - rightbmovex;
  }
  if (rightbulletsmallx <= -1000) {
    rightbulletsmallx = 900;
  }
  //up bullet movement
  if (score >= 59) {
    upbulletsmally = upbulletsmally + upbmovey;
  }
  if (upbulletsmally >= 1000) {
    upbulletsmally = -1000;
  }
  //down bullet movement
  if (score >= 79) {
    downbulletsmally = downbulletsmally + downbmovey;
  }
  if (downbulletsmally >= -1200) {
    downbulletsmally = 1200;
  }
  //ball bounce if hit edges or mouse
  if (playerballx > width || playerballx < 0 /*|| distToBall < playerballsize/2*/) {
    dx = dx * -1;
    playerballx + 100;
  }
  //ball bounce if hits top or bottom of screen
  if (playerbally > width || playerbally < 0) {
    dy = dy * -1;
    playerbally + 10;
  }
  //player hit conditions, lose score and move ball
  if (rightbulletsmallx <= 450) {
    score = score - 5;
    rightbulletsmallx = 1100;
    hit = hit + 1;
    dmg.play();
  }
  if (leftbulletsmallx >= 350) {
    score = score - 5;
    leftbulletsmallx = -1100;
    hit = hit + 1;
    dmg.play();
  }
  if (upbulletsmally >= 300) {
    score = score - 5;
    upbulletsmally = -1100;
    hit = hit + 1;
    dmg.play();
  }
  if (downbulletsmally == 500) {
    score = score - 5;
    downbulletsmally = 1100;
    hit = hit + 1;
    dmg.play();
  }
  //player block control systems 
  //block left
  var distToleftshield = dist(playerballx, playerbally, 300, 390);
  var leftdistToleftshield = dist(leftbulletsmallx, leftbulletsmally, 300, 390);
  //if left arrow held, block left
  if (keyIsDown(LEFT_ARROW) === true && !keyIsDown(RIGHT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 300, 300, 475);
    image(byteleft, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteleft, 330, 325, 150, 175);
    }
    //bounce bouncy
    if (distToleftshield < playerballsize / 2) {
      dx = dx * -1;
      //if clipping shield move
      playerballx = playerballx - 25;
    }
    //block and score
    if (leftdistToleftshield < playerballsize / 2) {
      leftbulletsmallx = -200;
      score = score + 2;
      leftbmovex = random(lvlTwoSpeeds);
      block.play();
    }
    //block right
  } else if (keyIsDown(RIGHT_ARROW) === true && !keyIsDown(LEFT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    var distTorightshield = dist(playerballx, playerbally, 500, 375);
    var rightdistTorightshield = dist(rightbulletsmallx, rightbulletsmally, 500, 375);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(500, 300, 500, 475);
    image(byteright, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteright, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteright, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteright, 330, 325, 150, 175);
    }
    if (distTorightshield < playerballsize / 2) {
      dx = dx * -1;
      //if clipping shield move
      playerballx = playerballx + 25;
    }
    //block and score
    if (rightdistTorightshield < playerballsize / 2) {
      rightbulletsmallx = 900;
      score = score + 2;
      rightbmovex = random(lvlTwoSpeeds);
      block.play();
    }
    //block up
  } else if (keyIsDown(UP_ARROW) === true && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToUpShield = dist(playerballx, playerbally, 350, 400);
    var upDistToUpShield = dist(upbulletsmallx, upbulletsmally, 400, 250);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 250, 500, 250);
    image(byteup, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteup, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteup, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteup, 330, 325, 150, 175);
    }
    if (distToUpShield < playerballsize / 2) {
      dy = dy * -1;
      //if clipping shield move
      playerballx = playerballx + 25;
    }
    //block and score
    if (upDistToUpShield < playerballsize / 2) {
      upbulletsmally = -1100;
      score = score + 3;
      upbmovey = random(lvlOneSpeeds);
      block.play();
    }
    //block down
  } if (keyIsDown(DOWN_ARROW) === true && !keyIsDown(UP_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToDownShield = dist(playerballx, playerbally, 350, 400);
    var downDistToDownShield = dist(downbulletsmallx, downbulletsmally, 400, 550);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 550, 500, 550);
    image(bytedown, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobytedown, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabytedown, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbytedown, 330, 325, 150, 175);
    }
    if (distToDownShield < playerballsize / 2) {
      dy = dy * -1;
      //if clipping shield move
      playerballx = playerballx + 25;
    }
    //block and score
    if (downDistToDownShield < playerballsize / 2) {
      downbulletsmally = 1000;
      score = score + 3;
      downbmovey = random(lvlOneSpeeds);

    }
  } else if (!keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    //idle
    image(byteidle, 325, 325, 150, 180);
    if (bytePallete == 1) {
      image(tetobyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 2) {
      image(megabyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 3) {
      image(ironbyteidle, 325, 325, 150, 180);
    }
  }

  //if score is 100, transition to level 3

  if (score >= 330) {
    gameState = "L3";
  }
}

function levelThree() {
  image(lvl3bkgnd, 0, 0, 800, 800);


  //establish mouse distance from ball
  var distToBall = dist(playerballx, playerbally, mouseX, mouseY);


  //remove all bullets
  leftbulletsmallx = 1000;
  leftbulletsmally = 1000;

  rightbulletsmallx = 1000;
  rightbulletsmally = 1000;

  downbulletsmallx = 1000;
  downbulletsmally = 1000;

  upbulletsmallx = 1000;
  upbulletsmally = 1000;

  //summon player ball
  fill('purple');
  ellipse(playerballx, playerbally, playerballsize, playerballsize);


  //movement of the balls
  //bounce ball

  if (bossDir == 1) {
    playerballx = playerballx + dx;
  } else if (bossDir == 2) {
    playerballx = playerballx + dx;
  } else if (bossDir == 3) {
    playerbally = playerbally + dy;
  } else if (bossDir == 4) {
    playerbally = playerbally + dy;
  }

  //ball bounce if hit edges or mouse
  if (playerballx > width || playerballx < 0 /*|| distToBall < playerballsize/2*/) {
    dx = dx * -1;
    playerballx + 100;
  }
  //ball bounce if hits top or bottom of screen
  if (playerbally > width || playerbally < 0) {
    dy = dy * -1;
    playerbally + 10;
  }

  //player block control systems 
  //block left
  var distToleftshield = dist(playerballx, playerbally, 300, 390);
  //if left arrow held, block left
  if (keyIsDown(LEFT_ARROW) === true && !keyIsDown(RIGHT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 300, 300, 475);
    image(byteleft, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteleft, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteleft, 330, 325, 150, 175);
    }
    //bounce bouncy
    if (distToleftshield < playerballsize / 2) {
      dx = dx * -1;
      score = score + 2;
      block.play();
      //if clipping shield move
      playerballx = playerballx - 25;
      bossDir = random(directionals);
      if (bossDir == 3) {
        upSideBoss();
      } else if (bossDir == 4) {
        downSideBoss();
      }
    }
  }
  //block right
  if (keyIsDown(RIGHT_ARROW) === true && !keyIsDown(LEFT_ARROW) && !keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW)) {
    var distTorightshield = dist(playerballx, playerbally, 500, 375);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(500, 300, 500, 475);
    image(byteright, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteright, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteright, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteright, 330, 325, 150, 175);
    }
    if (distTorightshield < playerballsize / 2) {
      dx = dx * -1;
      score = score + 2;
      block.play();
      //if clipping shield move
      playerballx = playerballx + 25;
      // chance to redirect
      bossDir = random(directionals);
      if (bossDir == 3) {
        upSideBoss();
      } else if (bossDir == 4) {
        downSideBoss();
      }
    }
    //block up
  } else if (keyIsDown(UP_ARROW) === true && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToUpShield = dist(playerballx, playerbally, 400, 250);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 250, 500, 250);
    image(byteup, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobyteup, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabyteup, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbyteup, 330, 325, 150, 175);
    }
    if (distToUpShield < playerballsize / 2) {
      dy = dy * -1;
      score = score + 4;
      block.play();
      //if clipping shield move
      playerbally = playerbally - 25;
      // chance to redirect
      bossDir = random(directionals);
      if (bossDir == 1) {
        leftSideBoss();
      } else if (bossDir == 2) {
        rightSideBoss();
      }
    }
    //block down
  } else if (keyIsDown(DOWN_ARROW) === true && !keyIsDown(UP_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    var distToDownShield = dist(playerballx, playerbally, 400, 550);
    strokeWeight(10);
    stroke(0, 255, 192, 180);
    line(300, 550, 500, 550);
    image(bytedown, 330, 325, 150, 175);
    if (bytePallete == 1) {
      image(tetobytedown, 330, 325, 150, 175);
    } else if (bytePallete == 2) {
      image(megabytedown, 330, 325, 150, 175);
    } else if (bytePallete == 3) {
      image(ironbytedown, 330, 325, 150, 175);
    }

    if (distToDownShield < playerballsize / 2) {
      dy = dy * -1;
      score = score + 4;
      block.play();
      //if clipping shield move
      playerbally = playerbally + 25;
      // chance to redirect
      bossDir = random(directionals);
      if (bossDir == 1) {
        leftSideBoss();
      } else if (bossDir == 2) {
        rightSideBoss();
      }
    }
  } else if (!keyIsDown(UP_ARROW) && !keyIsDown(DOWN_ARROW) && !keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW)) {
    //idle
    image(byteidle, 325, 325, 150, 180);
    if (bytePallete == 1) {
      image(tetobyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 2) {
      image(megabyteidle, 325, 325, 150, 180);
    } else if (bytePallete == 3) {
      image(ironbyteidle, 325, 325, 150, 180);
    }
  }
  //if score is 600, end
  if (score >= 600) {
    gameState = "WIN";
  }

  if (playerballx == 400 && playerbally == 400) {
    score = score - 5;
    hit = hit + 1;
    dmg.play();
  }
}

function winScreen() {
  if (hit == 10) {
    image(gameoverbkgnd, 0, 0, 800, 800);
  } else {
    image(winbkgnd, 0, 0, 800, 800);
  }
  //stop music
  teto.stop();
  //stop movements
  playerballx = 800;
  playerbally = 400;
  dx = 10;
  dy = 10;
  leftbmovex = 0;
  rightbmovex = 0;
  upbmovey = 0;
  downbmovey = 0;

  if (hit >= 10) {
    fill('black');
    textSize(45);
    text(("Score: " + score), 250, 375);
    text(("Hit: " + hit), 250, 420);
    if (hit >= 9 && hit <= 10) {
      stroke(25, 25, 80);
      text(("FINAL: D RANK.."), 250, 470);
    } else if (hit >= 6 && hit <= 8) {
      stroke('brown');
      text(("FINAL: C RANK.."), 250, 470);
    } else if (hit >= 4 && hit <= 5) {
      stroke(200);
      text(("FINAL: B RANK!"), 250, 470);
    } else if (hit >= 2 && hit <= 3) {
      stroke('yellow');
      text(("FINAL: A RANK!!"), 250, 470);
    } else if (hit <= 1) {
      stroke(255, 204, 0);
      text(("FINAL: S RANK!!!"), 250, 470);
    }
    stroke('white');
    textSize(60);
    text(("click to continue!"), 190, 600);
  }

  //text on win
  if (score >= 600) {
    fill('black');
    textSize(60);
    text(("Score: " + score), 120, 300);
    text(("Hit: " + hit), 120, 370);
    if (hit >= 9 && hit <= 10) {
      stroke(25, 25, 80);
      text(("FINAL: D RANK.."), 120, 450);
    } else if (hit >= 6 && hit <= 8) {
      stroke('brown');
      text(("FINAL: C RANK.."), 120, 450);
    } else if (hit >= 4 && hit <= 5) {
      stroke(200);
      text(("FINAL: B RANK!"), 120, 450);
    } else if (hit >= 2 && hit <= 3) {
      stroke('yellow');
      text(("FINAL: A RANK!!"), 120, 450);
    } else if (hit <= 1) {
      stroke(255, 204, 0);
      text(("FINAL: S RANK!!!"), 120, 450);
    }
    noStroke();
    text(("click to continue!"), 120, 600);
  }
  //save prev score
  prevScore = score;
}

function rightSideBoss() {
  playerballx = 800;
  playerbally = 400;
}
function leftSideBoss() {
  playerballx = 0;
  playerbally = 400;
}
function upSideBoss() {
  playerballx = 400;
  playerbally = 0;
}
function downSideBoss() {
  playerballx = 400;
  playerbally = 800;
}

function pauseScreen() {
  image(pausebkgnd, 0, 0, 800, 800);
}

function keyPressed() {
  if (key === 'p' && gameState != "PAUSE") {
    teto.pause();
    prevGameState = gameState;
    gameState = 'PAUSE';
  }
  if (key === 'r' && gameState == "PAUSE") {
    gameState = prevGameState;
    teto.play();
  }
  if (key === '1' && gameState == "MENU") {
    bytePallete = 1;
    tetoselect.play();
  }
  if (key === '2' && gameState == "MENU") {
    bytePallete = 2;
    mmxselect.play();
  }
  if (key === '3' && gameState == "MENU") {
    bytePallete = 3;
    ironselect.play();
  }
  if (key === '0' && gameState == "MENU") {
    bytePallete = 0;
    block.play();
  }
}

function mouseClicked() {
  if (gameState == "INTRO") {
    cutsceneFrame = cutsceneFrame + 1;
  } else if (gameState == "MENU") {
    cutsceneFrame = cutsceneFrame + 1;
  } else if (gameState == "WIN" || hit >= 10) {
    gameState = "MENU";
    cutsceneFrame = 5;
    hit = 0;
  }
  if (gameState == "WIN") {
    teto.stop();
    gameState = "MENU";
    cutsceneFrame = 5;
    hit = 0;
  }
}

function windowResized() {
  centerCanvas();
}
