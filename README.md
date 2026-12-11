# SurfingCoder 20 Questions

Think of a familiar answer and see if the computer can guess it in 20 questions.
The catalog includes 121 animals, objects, foods, places, and coastal subjects.

[Play on SurfingCoder](https://surfingcoder.com/20-questions/)

![A round in progress with three answers in the clue log.](docs/screenshot.webp)

## Play

1. Think of a subject. Open **Browse the catalog** if you want to pick a known answer.
2. Choose **Start round** and respond with **Yes**, **No**, or **Not sure**.
3. When the computer guesses, confirm or reject its guess. Clues, skipped questions, and guesses all use one turn. **Undo answer** restores the previous question and its turn.

The game runs in your browser. The catalog and clue definitions are in `deck.mjs`. The engine in `game.mjs` filters by previous answers and picks the unused question that best splits the remaining candidates. It reserves the last turn for a guess.

## Run locally

Serve this folder over HTTP and open [localhost:8000](http://localhost:8000/).

```sh
python -m http.server 8000
```

Run the model checks with Node.js 22 or newer.

```sh
node --test
```

Choose a category before a round if you want a smaller deck. The prompt shows how many matching answers remain, and explains whether a round ended from conflicting clues, rejected guesses, or the question limit.
