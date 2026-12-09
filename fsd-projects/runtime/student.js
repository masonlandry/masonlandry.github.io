function moveScenery() {
  for(var i = 0; i < scenery.building.instances.length; i++){
    var lampInstance = scenery.lamp.instances[i];
    var buildingInstance = scenery.building.instances[i];
     buildingInstance.x += buildingInstance.speedX - currentLevel.speed;
 lampInstance.x += lampInstance.speedX - currentLevel.speed;
    if(buildingInstance.x + buildingInstance.width < 0){
     buildingInstance.x = scenery.building.loopWidth;
    } 
        if(lampInstance.x + lampInstance.width < 0){
     lampInstance.x = scenery.lamp.loopWidth;
    }
    }


   
  // TODO 2: Move background scenery based on current level speed

}

function generateLevel() {
  for(var i = 0; i < currentLevel.gameObjects.length; i++){
    var currentObject = currentLevel.gameObjects[i];
    create(currentObject)
    console.log(currentObject.type, currentObject.kind) 
  }
  // TODO 3: Generate the current level's game objects
}

function create(obj) {

  if(obj.type === "obstacle"){
    makeObstacle(obj);
  } else if(obj.type === "enemy"){
    makeEnemy(obj);
  } else if(obj.type === "powerup"){
    makePowerup(obj);
  } else if(obj.type === "goal"){
    makeGoal(obj);
  } else if(obj.type === "platform"){
    makePlatform(obj);
  }
}

function filterObjects(type) {
  var filtered = [];
  for (var i = 0; i < gameObjects.length; i++){
    if(gameObjects[i].type === type){
      filtered.push(gameObjects[i]);
    }
  }
  //console.log(filtered);
  return filtered;
  // TODO 5: Return only the game objects of the specified type
}

function moveGameObjects(objectList) {
  for(var i = 0; i < objectList.length; i++){
    var currentObject = objectList[i];
    currentObject.x += currentObject.speedX - currentLevel.speed;
  }
  // TODO 6: Move all game objects of a single type based on speeds
}

function handleProjectileCollisions() {
  for(i = 0; i < gameObjects.length; i++){
    var currentObject = gameObjects[i]
    for(j = 0; j < projectiles.length; j++){
      var currentProjectile  = projectiles[j];
      if(isCollidingWithProjectile(currentObject, currentProjectile)){
        handleProjectileObjectCollision(j, i)
      }
    }
  }
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
  for(var i = 0; i < gameObjects.length; i++ ){
    var currentObject = gameObjects[i];
    if(currentObject.type !== "platform"){
      if(isGenericCollision(currentObject)){
         handleHallebotGenericCollision(i);
       }
    }
  }
 
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
  currentLevelIndex++;
  gameObjects = [];

  if(currentlLevelIndex >= LEVELS.length){
    player.winConditionMet = true;
  } else {
    currentlLevel = LEVELS[currentLevelIndex];
    generateLevel();
  }
}
