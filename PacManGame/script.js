//board
let board;  // will be storing canvas element
const rowCount = 21;
const columnCount = 19;
const tileSize = 32;
const boardWidth = columnCount * tileSize;
const boardHeight = rowCount * tileSize;
let context;

//images --- these variables will be storing image files
let blueGhostImage;
let orangeGhostImage;
let pinkGhostImage;
let redGhostImage;
let pacmanUpImage;
let pacmanDownImage;
let pacmanRightImage;
let pacmanLeftImage;
let wallImage;

window.onload = function () {
  board = document.getElementById("board");
  board.height = boardHeight;
  board.width = boardWidth;
  context = board.getContext("2d");

  loadImage();
};



// this function loads all the images in image object
function loadImage() {
  wallImage = new Image();
  wallImage.src = "./wall.png";

  blueGhostImage = new Image();
  blueGhostImage.src = "./blueGhost.png";

  orangeGhostImage = new Image();
  orangeGhostImage.src = "./orangeGhost.png";

  pinkGhostImage = new Image();
  pinkGhostImage.src = "./pinkGhost.png";

  redGhostImage = new Image();
  redGhostImage.src = "./redGhost.png";

  pacemanUpImage = new Image();
  pacmanUpImage.src = "./pacemanUp.png";

  pacemanDownImage = new Image();
  pacmanDownImage.src = "./pacemanDown.png";

  pacemanLeftImage = new Image();
  pacmanLeftImage.src = "./pacemanLeft.png";

  pacemanRightImage = new Image();
  pacmanRightImage.src = "./pacemanRight.png";
}

// 2d array of tile map
//X = wall, O = skip, P = pac man, ' ' = food
//Ghosts: b = blue, o = orange, p = pink, r = red

const tileMap = [
  "XXXXXXXXXXXXXXXXXXX",
  "X        X        X",
  "X XX XXX X XXX XX X",
  "X                 X",
  "X XX X XXXXX X XX X",
  "X    X       X    X",
  "XXXX XXXX XXXX XXXX",
  "OOOX X       X XOOO",
  "XXXX X XXrXX X XXXX",
  "O       bpo       O",
  "XXXX X XXXXX X XXXX",
  "OOOX X       X XOOO",
  "XXXX X XXXXX X XXXX",
  "X        X        X",
  "X XX XXX X XXX XX X",
  "X  X     P     X  X",
  "XX X X XXXXX X X XX",
  "X    X   X   X    X",
  "X XXXXXX X XXXXXX X",
  "X                 X",
  "XXXXXXXXXXXXXXXXXXX",
];

// iterating through this map row by row and column by bolumn
// representing each tile witha a class

const walls = new Set();
const foods = new Set();
const ghosts = new Set();
let pacman;

// using set here same as array, adding and deleting easire and values are unique

function loadMap() {
  walls.clear();
  foods.clear();
  ghosts.clear();
  // why did we clear 
//   because we will reuse this function for every block 

// let's iterate through tile mmap


  for ( let r = 0; r < rowCount; r ++){
     for(let c =0; c < columnCount; c++){
        const row = tileMap[r];
        const tileMapChar = row[c]

        const x = c*tileSize;
        const y = c*tileSize

        if(tileMapChar=='X'){
            //block Wall
            const wall = new Block(wallImage,x,y,tileSize, tileSize);
            walls.add(wall);

        }
        else if ( tileMapChar == 'b'){
            //blue ghost
            const ghost = new Block(blueGhostImage, x, y, tileSize, tileSize);
            ghosts.add(ghost)
        }
         else if ( tileMapChar == 'p'){
            //pink ghost
            const ghost = new Block(pinkGhostImage, x, y, tileSize, tileSize);
            ghosts.add(ghost)
        }
           else if ( tileMapChar == 'o'){
            //blue ghost
            const ghost = new Block(orangeGhostImage, x, y, tileSize, tileSize);
            ghosts.add(ghost)
        }
           else if ( tileMapChar == '0'){
            //red ghost
            const ghost = new Block(redGhostImage, x, y, tileSize, tileSize);
            ghosts.add(ghost)
        }
        else if(tileMapChar == 'P'){
            pacman = new Block(pacmanRightImage, x, y, tileSize, tileSize)
        }
        //pacman
    }
  }
}


// creating a blueprint/ class called block
// and inside that you can run automatically eery time you create a block 
// because this is a construct runnig automatically
// every time you create a new block
class Block {
  constructor(image, x, y, width, height) {
    this.image = image;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;

    this.startX = x;
    this.startY = y;

    // where to place the image and it's size
    // images are going to move
  }
}
