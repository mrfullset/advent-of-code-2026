import fs from 'node:fs';

const TREE = '#';
const GROUND = '.';

const input = fs.readFileSync(`${import.meta.dirname}/input.txt`).toString();
const map = Array.from(input.split('\n')).map(r => Array.from(r));
const mapSize = map.length;
let count = 0;

for (let row = 0; row < mapSize; row++) {
    for (let col = 0; col < mapSize; col++) {
        if (map[row][col] === GROUND) {
            continue;
        }

        let tRow = row + 1, tCol = col + 1;;
        while (tRow < mapSize && tCol < mapSize) {
            if (map[tRow][tCol] === TREE 
                && map[row][tCol] === TREE 
                && map[tRow][col] === TREE) {
                count++;
            }
            tRow++;
            tCol++;;
        }

    }
}

console.log(count);
