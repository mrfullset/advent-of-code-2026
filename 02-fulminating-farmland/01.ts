import fs from 'node:fs';

const PATTERN = 'roygbv';

const program = fs.readFileSync(`${import.meta.dirname}/input.txt`).toString();

let distance = 0, patternOffset = 0;
for (let i = 0; i < program.length; i++) {
    const command = program[i];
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