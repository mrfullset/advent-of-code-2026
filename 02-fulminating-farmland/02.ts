import fs from 'node:fs';

const PATTERN = 'roygbv';
const OPTIMISATION_PATTERN = PATTERN.slice(1, PATTERN.length) + PATTERN[0];

const program = fs.readFileSync(`${import.meta.dirname}/input.txt`).toString();
const optimisedProgram = Array.from(program).sort((a, b) => OPTIMISATION_PATTERN.indexOf(b) - OPTIMISATION_PATTERN.indexOf(a));

let distance = 0, patternOffset = 0;
for (let i = 0; i < optimisedProgram.length; i++) {
    const command = optimisedProgram[i];
    const commandIdx = PATTERN.indexOf(command);

    let delta = (patternOffset - commandIdx) % PATTERN.length;
    if (delta < 0) {
        delta = Math.abs(delta);
    } else {
        delta = PATTERN.length - delta;
    }

    distance += delta;
    patternOffset = commandIdx;
}

console.log(distance);
