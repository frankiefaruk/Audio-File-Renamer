import { drawKeyboard } from './keyboard.js';
import { handleImageUpload } from './color.js';
import { addRule, initUIEventListeners } from './ui.js';
import { generateXml } from './xml.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('keyboardCanvas');
    const ctx = canvas.getContext('2d');

    // Initial drawing of the keyboard
    drawKeyboard(ctx, canvas.width, canvas.height);

    // Set up all event listeners
    document.getElementById('imageLoader').addEventListener('change', handleImageUpload);
    document.getElementById('addRule').addEventListener('click', addRule);
    document.getElementById('exportXml').addEventListener('click', generateXml);

    // Initialize UI event listeners that depend on the DOM being ready
    initUIEventListeners();
});