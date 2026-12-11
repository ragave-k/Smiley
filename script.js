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