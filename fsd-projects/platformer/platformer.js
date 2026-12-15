$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "rgb(22, 20, 25)"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();

    // TODO 2 - Create Platforms
    createPlatform(500, 0, 20, 290);
    createPlatform(1350, 400, 50, 50, "red");
    
//  createPlatform(350, 500, 100, 10, "pink");
//  createPlatform(550, 400, 100, 10, "pink");
//  createPlatform(150, 600, 100, 10, "pink");
//  createPlatform(750, 300, 100, 10, "pink");
//  createPlatform(950, 200, 100, 10, "pink");
//  createPlatform(100, 650, 50, 10, "pink");



    // TODO 3 - Create Collectables
// createCollectable("diamond", 350, 520);
// createCollectable("diamond", 650, 350);
// createCollectable("diamond", 950, 250);
// createCollectable("steve", 1300, 100);
createCollectable("steve", 1350, 50);
createCollectable("diamond", 200, 170, 0.5, 0.7);



    
    // TODO 4 - Create Cannons
  
  createCannon("right", 400, 1300);
  createCannon("top", 1370, 350);
createCannon("Bottom", 500, 240);

    
    
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});