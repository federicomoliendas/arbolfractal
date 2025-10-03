// Variables globales
let trees = [];
let birds = [];
// Paleta de colores más minimalista
let leafColors = ['#A5D6A7', '#81C784', '#66BB6A', '#4CAF50', '#43A047'];
let fruitColors = ['#EF5350', '#EC407A', '#AB47BC', '#5C6BC0', '#FFA726'];
let barkColors = ['#795548', '#6D4C41', '#5D4037'];
let birdColors = ['#212121', '#424242', '#616161', '#757575'];
let skyColor = '#E3F2FD';
let groundColor = '#EEEEEE';

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(skyColor);
  
  // Dibujar el suelo
  fill(groundColor);
  rect(0, height * 0.8, width, height * 0.2);
  
  // Instrucciones
  textSize(18);
  fill(0);
  text('Haz clic en cualquier lugar para crear un árbol con pájaros', 20, 30);
}

function draw() {
  // Dibujar todos los árboles existentes
  for (let tree of trees) {
    tree.display();
  }
  
  // Dibujar todos los pájaros
  for (let bird of birds) {
    bird.update();
    bird.display();
  }
}

function mousePressed() {
  // Limpiar el canvas
  background(skyColor);
  
  // Dibujar el suelo
  fill(groundColor);
  rect(0, height * 0.8, width, height * 0.2);
  
  // Instrucciones
  textSize(18);
  fill(0);
  text('Haz clic en cualquier lugar para crear un árbol con pájaros', 20, 30);
  
  // Crear un nuevo árbol en la posición del clic
  if (mouseY < height * 0.8) {
    // Crear un árbol con características aleatorias para que sean distintos
    let trunkHeight = random(80, 220);  // Mayor variabilidad en la altura del tronco
    let branchLength = random(40, 120); // Mayor variabilidad en la longitud de las ramas
    let branchAngle = random(15, 45);   // Mayor variabilidad en el ángulo de las ramas
    let branchWidth = random(6, 14);    // Mayor variabilidad en el grosor de las ramas
    let fruitProbability = random(0.3, 0.7);
    let barkColor = random(barkColors);
    
    let newTree = new Tree(
      mouseX, 
      height * 0.8, 
      branchLength, 
      270, 
      branchWidth, 
      trunkHeight, 
      branchAngle, 
      fruitProbability,
      barkColor
    );
    trees.push(newTree);
    
    // Añadir pájaros al árbol
    let numBirds = floor(random(3, 8));
    for (let i = 0; i < numBirds; i++) {
      let birdX = mouseX + random(-100, 100);
      let birdY = height * 0.8 - random(50, 200);
      birds.push(new Bird(birdX, birdY, random(birdColors)));
    }
  }
}

// Clase para el árbol
class Tree {
  constructor(x, y, length, angle, branchWidth, trunkHeight, branchAngle, fruitProbability, barkColor) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.angle = angle;
    this.branchWidth = branchWidth;
    this.trunkHeight = trunkHeight || 120;
    this.branchAngle = branchAngle || 30;
    this.fruitProbability = fruitProbability || 0.4;
    this.barkColor = barkColor || '#5D4037';
    this.branches = [];
    this.leafPositions = [];
    this.fruitPositions = [];
    
    // Características únicas para cada árbol
    this.leafSize = random(5, 18);
    this.fruitSize = random(8, 15);
    this.branchingFactor = random(0.65, 0.8);
    this.leafDensity = random(0.6, 0.9); // Mayor densidad de hojas
  }
  
  display() {
    // Dibujar el tallo principal - diseño minimalista
    push();
    strokeWeight(this.branchWidth * 1.2);
    stroke(this.barkColor);
    line(this.x, this.y, this.x, this.y - this.trunkHeight);
    pop();
    
    // Dibujar las ramas - diseño minimalista
    push();
    strokeWeight(this.branchWidth * 0.8);
    stroke(this.barkColor);
    translate(this.x, this.y - this.trunkHeight);
    this.branch(0, 0, this.length, radians(this.angle), this.branchWidth);
    pop();
    
    // Dibujar hojas - diseño minimalista
    for (let leaf of this.leafPositions) {
      fill(leaf.color);
      noStroke();
      // Usar formas más simples para las hojas
      rect(leaf.x, leaf.y, leaf.size * 0.8, leaf.size * 0.8, 2);
    }
    
    // Dibujar frutos - diseño minimalista
    for (let fruit of this.fruitPositions) {
      fill(fruit.color);
      noStroke();
      // Usar círculos más pequeños para los frutos
      ellipse(fruit.x, fruit.y, fruit.size * 0.7, fruit.size * 0.7);
    }
  }
  
  branch(x, y, len, angle, width) {
    // Dibujar la rama
    line(0, 0, 0, -len);
    
    // Guardar la posición actual
    translate(0, -len);
    
    // Reducir el tamaño para la próxima rama
    len *= this.branchingFactor;
    width *= 0.7;
    
    // Condición de parada para la recursión
    if (len > 5) {
      // Rama derecha
      push();
      rotate(angle * (this.branchAngle/60));
      this.branch(0, 0, len, angle, width);
      pop();
      
      // Rama izquierda
      push();
      rotate(-angle * (this.branchAngle/60));
      this.branch(0, 0, len, angle, width);
      pop();
      
      // Rama central (opcional, para más densidad)
      if (random() > 0.6) {
        push();
        rotate(angle * 0.1);
        this.branch(0, 0, len * 0.8, angle, width);
        pop();
      }
    } else {
      // Posición actual en coordenadas globales
      let globalX = this.x + x;
      let globalY = this.y - this.trunkHeight + y - len;
      
      // Añadir varias hojas al final de la rama para mayor densidad
      if (random() < this.leafDensity) {
        // Añadir hoja principal
        this.leafPositions.push({
          x: globalX,
          y: globalY,
          color: random(leafColors),
          size: random(this.leafSize * 0.8, this.leafSize * 1.2)
        });
        
        // Añadir hojas adicionales alrededor
        let numExtraLeaves = floor(random(1, 4));
        for (let i = 0; i < numExtraLeaves; i++) {
          this.leafPositions.push({
            x: globalX + random(-10, 10),
            y: globalY + random(-10, 10),
            color: random(leafColors),
            size: random(this.leafSize * 0.6, this.leafSize)
          });
        }
      }
      
      // Añadir un fruto con cierta probabilidad
      if (random() < this.fruitProbability) {
        this.fruitPositions.push({
          x: globalX + random(-5, 5),
          y: globalY + random(-5, 5),
          color: random(fruitColors),
          size: random(this.fruitSize * 0.8, this.fruitSize * 1.2)
        });
      }
    }
  }
}

// Clase para los pájaros
class Bird {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.wingAngle = 0;
    this.wingSpeed = random(0.2, 0.5); // Aleteo más rápido
    this.size = random(6, 12); // Pájaros más pequeños para estilo minimalista
    this.direction = random([-1, 1]);
    this.speed = random(1, 3); // Más velocidad
    this.perched = true; // Comienzan posados
    this.perchTime = random(50, 150); // Menos tiempo posados
    this.perchCounter = 0;
    this.flyingHeight = random(50, 200); // Altura a la que vuelan
    this.flying = false; // Estado de vuelo
    this.startFlying = false; // Bandera para iniciar vuelo
    this.takeOffSpeed = random(2, 4); // Velocidad de despegue
  }
  
  update() {
    // Actualizar el ángulo de las alas
    this.wingAngle += this.wingSpeed;
    
    // Si se hace clic, todos los pájaros comienzan a volar
    if (mouseIsPressed && !this.startFlying) {
      this.startFlying = true;
      this.perched = false;
    }
    
    if (this.startFlying && !this.flying) {
      // Fase de despegue
      this.y -= this.takeOffSpeed;
      
      // Cuando alcanza cierta altura, comienza a volar horizontalmente
      if (this.y < height - this.flyingHeight) {
        this.flying = true;
      }
    } else if (this.flying) {
      // Vuelo horizontal con movimiento ondulante
      this.x += this.speed * this.direction;
      this.y += sin(frameCount * 0.1) * 1.5;
      
      // Cambiar de dirección si llega al borde
      if (this.x < 0 || this.x > width) {
        this.direction *= -1;
      }
    } else if (this.perched) {
      // Si está posado, contar el tiempo
      this.perchCounter++;
      if (this.perchCounter > this.perchTime) {
        this.perched = false;
        this.startFlying = true;
        this.perchCounter = 0;
      }
    }
  }
  
  display() {
    push();
    translate(this.x, this.y);
    
    // Girar según la dirección
    if (this.direction < 0) {
      scale(-1, 1);
    }
    
    // Estilo minimalista para el pájaro
    noStroke();
    
    // Alas
    if (!this.perched) {
      // Alas en movimiento
      fill(this.color);
      push();
      translate(0, 0);
      rotate(sin(this.wingAngle) * PI/4);
      // Alas más simples
      rect(-this.size, 0, this.size * 1.2, this.size/3, 2);
      pop();
    } else {
      // Alas plegadas
      fill(this.color);
      rect(-this.size/2, 0, this.size, this.size/3, 2);
    }
    
    // Cuerpo - más simple
    fill(this.color);
    rect(0, -this.size/2, this.size * 1.5, this.size/1.5, 5);
    
    // Cabeza - más simple
    rect(this.size * 1.2, -this.size/1.8, this.size * 0.7, this.size/1.8, 3);
    
    // Pico - más simple
    fill('#FF9800');
    triangle(
      this.size * 1.8, -this.size/2,
      this.size * 2.2, -this.size/2,
      this.size * 1.8, -this.size/3
    );
    
    // Ojo
    fill(0);
    ellipse(this.size * 1.5, -this.size/1.3, this.size/5, this.size/5);
    
    pop();
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  background(skyColor);
  
  // Redibujar el suelo
  fill(groundColor);
  rect(0, height * 0.8, width, height * 0.2);
  
  // Instrucciones
  textSize(18);
  fill(0);
  text('Haz clic en cualquier lugar para crear un árbol con pájaros', 20, 30);
}