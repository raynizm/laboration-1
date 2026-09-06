import readline from 'node:readline';
import figlet from 'figlet';
import { pastel } from 'gradient-string';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function reveal(text) {
  const lines = text.split('\n');

  for (const line of lines) {
    console.log(pastel(line));
    await sleep(100);
  }
}

rl.question('What is your name? ', async (name) => {
  console.clear();

  const text = figlet.textSync(`Hello, ${name}!`);

  await reveal(text);

  rl.close();
});
