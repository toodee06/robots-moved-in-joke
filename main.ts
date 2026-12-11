import { mkdirSync, writeFileSync } from 'node:fs';

const joke =
  'Nobody saw the robots move in; I just woke up to a vacuum that judges my floors, a kettle that books my mornings, and a doorbell deciding who may visit.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', joke);
