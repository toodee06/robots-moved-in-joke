import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "Nobody saw the robots move in; I just woke up to a vacuum that judges my floors, a kettle that books my mornings, and a doorbell that decides who deserves to visit.");
