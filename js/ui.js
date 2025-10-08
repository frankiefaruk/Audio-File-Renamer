import { updateKeyboard } from './keyboard.js';

let rules = [];
let activeRuleColorPicker = null;
let nextRuleId = 0; // Use a counter for unique IDs

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

function getNoteName(midiNumber) {
    if (midiNumber < 0 || midiNumber > 127) return "Invalid";
    const octave = Math.floor(midiNumber / 12) - 1;
    const noteIndex = midiNumber % 12;
    return `${NOTE_NAMES[noteIndex]}${octave}`;
}

export function addRule() {
    const ruleId = nextRuleId++;
    const newRule = {
        id: ruleId,
        startNote: 24, // C1
        endNote: 35,   // B1
        color: '#FF0000', // Default color
    };
    rules.push(newRule);

    const rulesContainer = document.getElementById('rules');
    const ruleDiv = document.createElement('div');
    ruleDiv.className = 'rule';
    ruleDiv.dataset.ruleId = ruleId;

    const startNoteSelect = document.createElement('select');
    for (let i = 0; i <= 108; i++) {
        const option = new Option(getNoteName(i), i);
        startNoteSelect.add(option);
    }
    startNoteSelect.value = newRule.startNote;
    startNoteSelect.addEventListener('change', (e) => {
        const rule = rules.find(r => r.id === ruleId);
        if (rule) rule.startNote = parseInt(e.target.value);
        triggerUpdate();
    });

    const endNoteSelect = document.createElement('select');
    for (let i = 0; i <= 108; i++) {
        const option = new Option(getNoteName(i), i);
        endNoteSelect.add(option);
    }
    endNoteSelect.value = newRule.endNote;
    endNoteSelect.addEventListener('change', (e) => {
        const rule = rules.find(r => r.id === ruleId);
        if (rule) rule.endNote = parseInt(e.target.value);
        triggerUpdate();
    });

    const colorPicker = document.createElement('div');
    colorPicker.className = 'color-box';
    colorPicker.style.backgroundColor = newRule.color;
    colorPicker.addEventListener('click', () => {
        activeRuleColorPicker = colorPicker;
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.addEventListener('click', () => {
        rules = rules.filter(r => r.id !== ruleId);
        rulesContainer.removeChild(ruleDiv);
        triggerUpdate();
    });

    ruleDiv.append("From: ", startNoteSelect, " To: ", endNoteSelect, colorPicker, deleteBtn);
    rulesContainer.appendChild(ruleDiv);
    triggerUpdate();
}

export function initUIEventListeners() {
    document.getElementById('palette').addEventListener('click', (e) => {
        if (e.target.classList.contains('color-box') && activeRuleColorPicker) {
            const newColor = e.target.dataset.color;
            activeRuleColorPicker.style.backgroundColor = newColor;

            const ruleId = parseInt(activeRuleColorPicker.closest('.rule').dataset.ruleId);
            const rule = rules.find(r => r.id === ruleId);
            if (rule) {
                rule.color = newColor;
            }

            activeRuleColorPicker = null;
            triggerUpdate();
        }
    });
}

function triggerUpdate() {
    const canvas = document.getElementById('keyboardCanvas');
    const ctx = canvas.getContext('2d');
    updateKeyboard(ctx, rules, canvas.width, canvas.height);
}

export function getRules() {
    return rules;
}