const WHITE_KEY_WIDTH = 20;
const WHITE_KEY_HEIGHT = 100;
const BLACK_KEY_WIDTH = 12;
const BLACK_KEY_HEIGHT = 60;

const KEY_COLORS = {
    white: '#FFFFFF',
    black: '#000000',
    border: '#000000',
};

// This map will store the drawing coordinates for each MIDI note.
const notePositions = {};

// A helper to check if a MIDI note is a black key.
const isBlackKey = (midi) => [1, 3, 6, 8, 10].includes(midi % 12);

export function drawKeyboard(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = KEY_COLORS.border;
    ctx.lineWidth = 1;

    let currentX = 0;
    // We are drawing from C0 (MIDI 12) to C8 (MIDI 108)
    const startNote = 12;
    const endNote = 108;

    // First, draw all the white keys and store their positions.
    for (let midi = startNote; midi <= endNote; midi++) {
        if (!isBlackKey(midi)) {
            notePositions[midi] = {
                x: currentX,
                y: 0,
                width: WHITE_KEY_WIDTH,
                height: WHITE_KEY_HEIGHT,
                isBlack: false,
            };
            ctx.fillStyle = KEY_COLORS.white;
            ctx.fillRect(currentX, 0, WHITE_KEY_WIDTH, WHITE_KEY_HEIGHT);
            ctx.strokeRect(currentX, 0, WHITE_KEY_WIDTH, WHITE_KEY_HEIGHT);
            currentX += WHITE_KEY_WIDTH;
        }
    }

    // Second, draw all the black keys on top and store their positions.
    for (let midi = startNote; midi <= endNote; midi++) {
        if (isBlackKey(midi)) {
            // The position of a black key is relative to the white key before it.
            const prevWhiteKeyPos = notePositions[midi - 1];
            if (prevWhiteKeyPos) {
                const blackKeyX = prevWhiteKeyPos.x + WHITE_KEY_WIDTH - (BLACK_KEY_WIDTH / 2);
                notePositions[midi] = {
                    x: blackKeyX,
                    y: 1,
                    width: BLACK_KEY_WIDTH,
                    height: BLACK_KEY_HEIGHT,
                    isBlack: true,
                };
                ctx.fillStyle = KEY_COLORS.black;
                ctx.fillRect(blackKeyX, 1, BLACK_KEY_WIDTH, BLACK_KEY_HEIGHT);
                ctx.strokeRect(blackKeyX, 1, BLACK_KEY_WIDTH, BLACK_KEY_HEIGHT);
            }
        }
    }
}

export function updateKeyboard(ctx, rules, width, height) {
    // On update, redraw the base keyboard first.
    drawKeyboard(ctx, width, height);

    // Apply a semi-transparent effect to the rule colors.
    ctx.globalAlpha = 0.7;

    rules.forEach(rule => {
        // For each rule, loop through its note range.
        for (let midi = rule.startNote; midi <= rule.endNote; midi++) {
            const pos = notePositions[midi];
            if (pos) {
                // Draw a colored rectangle over the key.
                ctx.fillStyle = rule.color;
                ctx.fillRect(pos.x, pos.y, pos.width, pos.height);
            }
        }
    });

    // Reset alpha to default.
    ctx.globalAlpha = 1.0;
}