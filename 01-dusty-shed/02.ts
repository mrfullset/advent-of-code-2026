import fs from 'node:fs';

const input = fs.readFileSync(`${import.meta.dirname}/input.txt`).toString();
const numbers = input.split('\n').map(Number);
const frequencies: Record<number, number> = {};
numbers.forEach(value => {
    if (!frequencies[value]) {
        frequencies[value] = 1;
    } else {
        frequencies[value]++;
    }
})

const top3Numbers = Object.entries(frequencies).sort((a, b) => a[1] - b[1]).map(f => Number(f[0])).slice(0, 3);
const result = top3Numbers.reduce((prev, curr) => prev * curr);
console.log(result);
