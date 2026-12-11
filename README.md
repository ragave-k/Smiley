# Ex07 Smiley Drawing using HTML5 Canvas
## Date: 30/11/2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

index.html
```
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Canvas Studio - Drawing App</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="header">
        <div class="brand">
            <span class="logo">✏️</span>
            <div>
                <h1>Canvas Studio</h1>
                <p>Bring your imagination to life</p>
            </div>
        </div>
        <span class="status" id="status">● Ready to draw</span>
    </header>

    <main class="container">
        <section class="toolbar">
            <div class="tool-section">
                <h3>Drawing Tools</h3>
                <div class="tools">
                    <button type="button" class="tool active" data-tool="freehand">✍<span>Pen</span></button>
                    <button type="button" class="tool" data-tool="line">╱<span>Line</span></button>
                    <button type="button" class="tool" data-tool="rectangle">▭<span>Rectangle</span></button>
                    <button type="button" class="tool" data-tool="circle">◯<span>Circle</span></button>
                    <button type="button" class="tool" data-tool="eraser">🧽<span>Eraser</span></button>
                </div>
            </div>

            <div class="tool-section">
                <h3>Drawing Color</h3>
                <div class="color-row">
                    <input type="color" id="colorPicker" value="#6750e8" aria-label="Choose drawing color">
                    <span id="colorValue">#6750E8</span>
                </div>
                <div class="presets">
                    <button type="button" data-color="#6750e8" style="background:#6750e8" aria-label="Purple"></button>
                    <button type="button" data-color="#ff5252" style="background:#ff5252" aria-label="Red"></button>
                    <button type="button" data-color="#2196f3" style="background:#2196f3" aria-label="Blue"></button>
                    <button type="button" data-color="#00a86b" style="background:#00a86b" aria-label="Green"></button>
                    <button type="button" data-color="#ff9800" style="background:#ff9800" aria-label="Orange"></button>
                    <button type="button" data-color="#111111" style="background:#111111" aria-label="Black"></button>
                </div>
            </div>

            <div class="tool-section">
                <h3>Brush Size</h3>
                <div class="size-row">
                    <input type="range" id="brushSize" min="1" max="30" value="5">
                    <span id="sizeValue">5px</span>
                </div>
            </div>

            <div class="tool-section actions">
                <h3>Canvas Actions</h3>
                <button type="button" id="undoBtn" class="action-btn">↶ Undo</button>
                <button type="button" id="clearBtn" class="action-btn danger">🗑 Clear Canvas</button>
                <button type="button" id="downloadBtn" class="action-btn primary">⬇ Download PNG</button>
            </div>
        </section>

        <section class="workspace">
            <div class="canvas-heading">
                <div>
                    <h2>Drawing Workspace</h2>
                    <p>Start creating something amazing!</p>
                </div>
                <span class="canvas-label">800 × 500 Canvas</span>
            </div>

            <div class="canvas-container">
                <canvas id="drawingCanvas" width="800" height="500">
                    Your browser does not support HTML canvas.
                </canvas>
            </div>

            <p class="hint">💡 Select a tool, choose your color and start drawing.</p>
        </section>
    </main>

    <footer>
        <p>Created using HTML, CSS &amp; JavaScript</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```
style.css
```
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    min-height: 100vh;
    background: #f4f5fb;
    color: #25243a;
    font-family: Arial, sans-serif;
}

.header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 5%;
    background: white;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
}

.logo {
    font-size: 35px;
}

.brand h1 {
    color: #6750e8;
    font-size: 23px;
}

.brand p {
    margin-top: 4px;
    color: #888;
    font-size: 12px;
}

.status {
    color: #16a36a;
    font-size: 13px;
}

.container {
    display: grid;
    grid-template-columns: 250px minmax(0, 1fr);
    gap: 25px;
    max-width: 1250px;
    margin: 35px auto;
    padding: 0 20px;
}

.toolbar,
.workspace {
    padding: 22px;
    border-radius: 15px;
    background: white;
    box-shadow: 0 5px 25px rgba(0, 0, 0, 0.04);
}

.tool-section {
    margin-bottom: 27px;
}

.tool-section h3 {
    margin-bottom: 15px;
    font-size: 14px;
}

.tools {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
}

.tool {
    padding: 12px 5px;
    border: 1px solid #eceaf7;
    border-radius: 9px;
    background: #f5f4fc;
    color: #555;
    font-size: 17px;
    cursor: pointer;
    transition: 0.2s;
}

.tool span {
    display: block;
    margin-top: 6px;
    font-size: 11px;
}

.tool:hover,
.tool.active {
    border-color: #6750e8;
    background: #6750e8;
    color: white;
}

.color-row,
.size-row {
    display: flex;
    align-items: center;
    gap: 12px;
}

#colorPicker {
    width: 45px;
    height: 38px;
    border: 0;
    background: none;
    cursor: pointer;
}

#colorValue,
#sizeValue {
    color: #777;
    font-size: 12px;
}

.presets {
    display: flex;
    gap: 10px;
    margin-top: 14px;
}

.presets button {
    width: 24px;
    height: 24px;
    border: 2px solid white;
    border-radius: 50%;
    outline: 1px solid #ddd;
    cursor: pointer;
}

.presets button:hover {
    transform: scale(1.15);
}

#brushSize {
    width: 100%;
    accent-color: #6750e8;
    cursor: pointer;
}

.action-btn {
    display: block;
    width: 100%;
    margin-bottom: 10px;
    padding: 11px;
    border: 0;
    border-radius: 8px;
    background: #f1f0f9;
    color: #555;
    font-weight: 600;
    cursor: pointer;
}

.action-btn:hover {
    opacity: 0.85;
}

.danger {
    background: #fff0f0;
    color: #e54848;
}

.primary {
    background: #6750e8;
    color: white;
}

.workspace {
    min-width: 0;
}

.canvas-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 20px;
}

.canvas-heading h2 {
    font-size: 20px;
}

.canvas-heading p {
    margin-top: 6px;
    color: #999;
    font-size: 12px;
}

.canvas-label {
    padding: 8px 12px;
    border-radius: 20px;
    background: #f2f0ff;
    color: #6750e8;
    font-size: 11px;
    white-space: nowrap;
}

.canvas-container {
    width: 100%;
    overflow: hidden;
    border: 2px dashed #d8d4ef;
    border-radius: 10px;
    background: white;
}

canvas {
    display: block;
    width: 100%;
    height: auto;
    background: white;
    cursor: crosshair;
    touch-action: none;
}

.hint {
    margin-top: 17px;
    color: #999;
    font-size: 12px;
    text-align: center;
}

footer {
    padding: 20px;
    color: #999;
    font-size: 12px;
    text-align: center;
}

@media (max-width: 800px) {
    .container {
        grid-template-columns: 1fr;
    }

    .toolbar {
        order: 2;
    }

    .workspace {
        order: 1;
    }
}

@media (max-width: 500px) {
    .header {
        padding: 15px;
    }

    .status {
        display: none;
    }

    .canvas-heading {
        align-items: flex-start;
    }
}
```
script.js
```
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const colorValue = document.getElementById("colorValue");
const sizeValue = document.getElementById("sizeValue");
const status = document.getElementById("status");

const canvasWidth = 800;
const canvasHeight = 500;

let currentTool = "freehand";
let currentColor = "#6750e8";
let currentSize = 5;
let isDrawing = false;
let startX = 0;
let startY = 0;
let shapes = [];
let history = [];

function setupCanvas() {
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);

    ctx.setTransform(
        canvas.width / canvasWidth, 0,
        0, canvas.height / canvasHeight,
        0, 0
    );

    redraw();
}

function saveHistory() {
    history.push(JSON.stringify(shapes));

    if (history.length > 50) {
        history.shift();
    }
}

function drawShape(context, shape) {
    context.save();
    context.beginPath();
    context.strokeStyle = shape.color;
    context.lineWidth = shape.size;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.globalCompositeOperation =
        shape.tool === "eraser" ? "destination-out" : "source-over";

    if (shape.tool === "freehand" || shape.tool === "eraser") {
        if (!shape.points || shape.points.length === 0) {
            context.restore();
            return;
        }

        context.moveTo(shape.points[0].x, shape.points[0].y);

        shape.points.forEach(point => {
            context.lineTo(point.x, point.y);
        });

        context.stroke();
    } else if (shape.tool === "line") {
        context.moveTo(shape.x1, shape.y1);
        context.lineTo(shape.x2, shape.y2);
        context.stroke();
    } else if (shape.tool === "rectangle") {
        context.strokeRect(
            shape.x1,
            shape.y1,
            shape.x2 - shape.x1,
            shape.y2 - shape.y1
        );
    } else if (shape.tool === "circle") {
        const radius = Math.hypot(
            shape.x2 - shape.x1,
            shape.y2 - shape.y1
        );

        context.arc(shape.x1, shape.y1, radius, 0, Math.PI * 2);
        context.stroke();
    }

    context.restore();
}

function redraw() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    shapes.forEach(shape => drawShape(ctx, shape));
}

function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: ((event.clientX - rect.left) / rect.width) * canvasWidth,
        y: ((event.clientY - rect.top) / rect.height) * canvasHeight
    };
}

document.querySelectorAll(".tool").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tool").forEach(toolButton => {
            toolButton.classList.remove("active");
        });

        button.classList.add("active");
        currentTool = button.dataset.tool;
        canvas.style.cursor = currentTool === "eraser" ? "cell" : "crosshair";
        status.textContent = `● ${button.querySelector("span").textContent} selected`;
    });
});

colorPicker.addEventListener("input", () => {
    currentColor = colorPicker.value;
    colorValue.textContent = currentColor.toUpperCase();
});

document.querySelectorAll(".presets button").forEach(button => {
    button.addEventListener("click", () => {
        currentColor = button.dataset.color;
        colorPicker.value = currentColor;
        colorValue.textContent = currentColor.toUpperCase();
    });
});

brushSize.addEventListener("input", () => {
    currentSize = Number(brushSize.value);
    sizeValue.textContent = `${currentSize}px`;
});

canvas.addEventListener("pointerdown", event => {
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);

    const position = getPosition(event);
    isDrawing = true;
    startX = position.x;
    startY = position.y;

    saveHistory();

    if (currentTool === "freehand" || currentTool === "eraser") {
        shapes.push({
            tool: currentTool,
            color: currentColor,
            size: currentSize,
            points: [position]
        });
    }
});

canvas.addEventListener("pointermove", event => {
    if (!isDrawing) return;

    const position = getPosition(event);

    if (currentTool === "freehand" || currentTool === "eraser") {
        shapes[shapes.length - 1].points.push(position);
        redraw();
        return;
    }

    redraw();

    drawShape(ctx, {
        tool: currentTool,
        color: currentColor,
        size: currentSize,
        x1: startX,
        y1: startY,
        x2: position.x,
        y2: position.y
    });
});

function stopDrawing(event) {
    if (!isDrawing) return;

    isDrawing = false;

    if (currentTool !== "freehand" && currentTool !== "eraser") {
        const position = getPosition(event);

        shapes.push({
            tool: currentTool,
            color: currentColor,
            size: currentSize,
            x1: startX,
            y1: startY,
            x2: position.x,
            y2: position.y
        });
    }

    redraw();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);

document.getElementById("undoBtn").addEventListener("click", () => {
    if (history.length === 0) return;

    shapes = JSON.parse(history.pop());
    redraw();
});

document.getElementById("clearBtn").addEventListener("click", () => {
    if (shapes.length === 0) return;

    saveHistory();
    shapes = [];
    redraw();
});

document.getElementById("downloadBtn").addEventListener("click", () => {
    const drawing = document.createElement("canvas");
    drawing.width = canvasWidth;
    drawing.height = canvasHeight;

    const drawingContext = drawing.getContext("2d");
    shapes.forEach(shape => drawShape(drawingContext, shape));

    const output = document.createElement("canvas");
    output.width = canvasWidth;
    output.height = canvasHeight;

    const outputContext = output.getContext("2d");
    outputContext.fillStyle = "#ffffff";
    outputContext.fillRect(0, 0, canvasWidth, canvasHeight);
    outputContext.drawImage(drawing, 0, 0);

    const link = document.createElement("a");
    link.download = "my-drawing.png";
    link.href = output.toDataURL("image/png");
    link.click();
});

window.addEventListener("resize", setupCanvas);
setupCanvas();

```
## OUTPUT

![alt text](<Screenshot 2026-12-11 160754.png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
