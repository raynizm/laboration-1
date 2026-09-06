import readline from 'node:readline'
import figlet from 'figlet'
import { pastel } from 'gradient-string'

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

/**
 * Returns a promise that resolves after the given number of milliseconds.
 *
 * @param {number} ms - Time to wait, in milliseconds.
 * @returns {Promise<void>} Resolves when the time has elapsed.
 */
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Prints each line of the given text in pastel colors, one line at a time.
 *
 * @param {string} text - Multi-line text to display.
 */
async function reveal(text) {
  const lines = text.split('\n')

  for (const line of lines) {
    console.log(pastel(line))
    await sleep(100)
  }
}

rl.question('What is your name? ', async (name) => {
  console.clear()

  const text = figlet.textSync(`Hello, ${name}!`)

  await reveal(text)

  rl.close()
})
