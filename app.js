const scene = document.querySelector(".scene");
const seesaw = document.querySelector(".seesaw");

let objectCount = 0;
const maxObjects = 6;

scene.addEventListener("click", createElement);

let nextWeight = Math.floor(Math.random() * 10) + 1;
document.getElementById("nextWeightDisplay").textContent = `Next weight: ${nextWeight}kg`;

function createElement(event) {
  
  if (event.target !== seesaw){ 
    return;
  }


  if (objectCount >= maxObjects){ 
    return;
  }


  const seesawWidth = seesaw.clientWidth;
  let clickX = event.offsetX; 

  
  const margin = 15;
  if (clickX < margin){ 
    clickX = margin;
  }

  if (clickX > seesawWidth - margin) {
    clickX = seesawWidth - margin;
  }


  const offsetFromPivot = clickX - seesawWidth / 2;

 
  const object = document.createElement("div");
  object.classList.add("object");

  
  const weight = nextWeight;
  object.dataset.weight = weight;
  object.dataset.offset = offsetFromPivot;
  object.textContent = `${weight}kg`;

 
  object.style.position = "absolute";
  object.style.top = "-25px";
  object.style.left = `${clickX - 15}px`;

  const existing = seesaw.querySelectorAll(".object");
  let tooClose = false;
  existing.forEach(function(x){
    const prevLeft = parseFloat(x.style.left) || 0;
    if (Math.abs(prevLeft - (clickX - 15)) < 20){ 
      tooClose = true;
    }
  });
  if (tooClose) 
    return;

  
  seesaw.appendChild(object);
  objectCount++;


  updateSeesawAngle();

  
  if (objectCount === maxObjects) {
    console.log("Reached max objects — simulation complete.");

    
    nextWeight = 0;
    document.getElementById("nextWeightDisplay").textContent = `Next weight: 0kg`;

 
    document.getElementById("restartBtn").style.display = "block";

  
    scene.removeEventListener("click", createElement);
    return;
  }


  nextWeight = Math.floor(Math.random() * 10) + 1;
  document.getElementById("nextWeightDisplay").textContent = `Next weight: ${nextWeight}kg`;
}


function updateSeesawAngle() {
  const objects = seesaw.querySelectorAll(".object");

  let leftTorque = 0, 
  rightTorque = 0;
  let leftWeight = 0, 
  rightWeight = 0;

  objects.forEach(function(obj){
    const w = parseFloat(obj.dataset.weight) || 0;
    const d = parseFloat(obj.dataset.offset) || 0; 

    if (d < 0) { 
      leftTorque += w * Math.abs(d); 
      leftWeight += w; 
    }
    else { 
      rightTorque += w * d;
      rightWeight += w; 
    }
  });

  let angle = (rightTorque - leftTorque) / 10;     
  angle = Math.max(-30, Math.min(30, angle));

  seesaw.style.transform = `translateX(-50%) rotate(${angle}deg)`;

  const lw = document.getElementById("leftWeightDisplay");
  const rw = document.getElementById("rightWeightDisplay");
  const ang = document.getElementById("angleDisplay");

  if (lw) lw.textContent = `Left weight: ${leftWeight.toFixed(1)}kg`;
  if (rw) rw.textContent = `Right weight: ${rightWeight.toFixed(1)}kg`;
  if (ang) ang.textContent = `Tilt angle: ${angle.toFixed(1)}°`;

  console.log(
    `LT=${leftTorque.toFixed(1)} | RT=${rightTorque.toFixed(1)} | angle=${angle.toFixed(1)}°`
  );
}
document.getElementById("resetBtn").addEventListener("click", () => {
  
  const objects = seesaw.querySelectorAll(".object");
  objects.forEach(obj => obj.remove());

  
  objectCount = 0;
  nextWeight = Math.floor(Math.random() * 10) + 1;

 
  document.getElementById("leftWeightDisplay").textContent = "Left weight: 0kg";
  document.getElementById("rightWeightDisplay").textContent = "Right weight: 0kg";
  document.getElementById("nextWeightDisplay").textContent = `Next weight: ${nextWeight}kg`;
  document.getElementById("angleDisplay").textContent = "Tilt angle: 0°";

  
  seesaw.style.transform = `translateX(-50%) rotate(0deg)`;

  
  document.getElementById("restartBtn").style.display = "none";

  
  scene.removeEventListener("click", createElement); 
  scene.addEventListener("click", createElement);   

  console.log("🔄 Reset completed.");
});

document.getElementById("restartBtn").addEventListener("click", () => {
 
  const objects = seesaw.querySelectorAll(".object");
  objects.forEach(obj => obj.remove());

  
  objectCount = 0;
  nextWeight = Math.floor(Math.random() * 10) + 1;

  document.getElementById("leftWeightDisplay").textContent = "Left weight: 0kg";
  document.getElementById("rightWeightDisplay").textContent = "Right weight: 0kg";
  document.getElementById("nextWeightDisplay").textContent = `Next weight: ${nextWeight}kg`;
  document.getElementById("angleDisplay").textContent = "Tilt angle: 0°";

  
  seesaw.style.transform = `translateX(-50%) rotate(0deg)`;

  
  document.getElementById("restartBtn").style.display = "none";


  scene.addEventListener("click", createElement);
});


