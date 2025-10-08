// State for extracted colors
let extractedPalette = [];

export function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            extractedPalette = extractColors(img, 8);
            displayPalette(extractedPalette);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function extractColors(img, count) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const MAX_WIDTH = 100; // Resize for performance
    const scale = MAX_WIDTH / img.width;
    canvas.width = MAX_WIDTH;
    canvas.height = img.height * scale;

    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const colorMap = {};

    // Sample pixels to build a color frequency map
    for (let i = 0; i < imageData.length; i += 4 * 4) { // Sample every 4th pixel
        const r = imageData[i];
        const g = imageData[i + 1];
        const b = imageData[i + 2];
        const alpha = imageData[i + 3];

        // Ignore transparent or very light/dark pixels
        if (alpha < 125 || (r > 250 && g > 250 && b > 250) || (r < 5 && g < 5 && b < 5)) {
            continue;
        }

        const hex = rgbToHex(r, g, b);
        colorMap[hex] = (colorMap[hex] || 0) + 1;
    }

    // Sort colors by frequency
    const sortedColors = Object.keys(colorMap).sort((a, b) => colorMap[b] - colorMap[a]);

    return sortedColors.slice(0, count);
}

function displayPalette(colors) {
    const paletteContainer = document.getElementById('palette');
    paletteContainer.innerHTML = ''; // Clear previous palette

    colors.forEach(color => {
        const colorBox = document.createElement('div');
        colorBox.className = 'color-box';
        colorBox.style.backgroundColor = color;
        colorBox.dataset.color = color;
        paletteContainer.appendChild(colorBox);
    });
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}

export function getPalette() {
    return extractedPalette;
}