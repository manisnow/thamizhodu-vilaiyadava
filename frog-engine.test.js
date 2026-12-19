import test from "node:test";
import assert from "node:assert/strict";
import { fresh } from "./lesson.js";
import {
  beginGame,
  attempt,
  nextQuestion,
  gameProgress,
} from "./games-engine.js";

function miss(game) {
  const pos = game.pos,
    q = game.questions[pos];
  const result = attempt(
    game,
    q.options.find((n) => n !== q.i),
  );
  assert.equal(result.correct, false);
  assert.equal(attempt(game, q.i), null);
  nextQuestion(game);
  assert.equal(game.pos, pos);
  assert.equal(q.guided, true);
}

test("First steps keeps 16 questions, a guided retry and an independent revisit", () => {
  const s = fresh(),
    game = beginGame(s, "frog", 0, () => 0.23);
  const targets = new Set(game.questions.map((q) => q.i));
  miss(game);
  miss(game);
  assert.equal(game.questions.length, 16);
  assert.deepEqual(new Set(game.questions.map((q) => q.i)), targets);
  assert.equal(game.questions[4].i, game.questions[0].i);
  assert.equal(game.questions[4].guided, undefined);
  for (let pos = 0; pos < 16; pos++) {
    const q = game.questions[pos];
    assert.deepEqual(attempt(game, q.i), { correct: true, guided: pos === 0 });
    gameProgress(s, "frog", pos === 15, game.first);
    nextQuestion(game);
    assert.equal(game.pos, pos + 1);
  }
  assert.deepEqual(s.games.frog, { rounds: 16, completed: 1, best: 15 });
});

test("Every Frog difficulty preserves choice counts and valid answers even on repeated misses", () => {
  for (const level of [0, 1, 2]) {
    for (const firstMiss of [0, 2, 5, 11, 13, 14, 15]) {
      const game = beginGame(fresh(), "frog", level, () => 0.66);
      for (let pos = 0; pos < 16; pos++) {
        const q = game.questions[pos];
        assert.equal(q.kind, pos % 4 === 0 ? "recognize" : "listen");
        assert.equal(q.options.length, level === 0 && pos < 6 ? 2 : 3);
        assert.equal(new Set(q.options).size, q.options.length);
        assert.ok(q.options.includes(q.i));
        if (pos >= firstMiss) {
          miss(game);
          miss(game);
        }
        assert.equal(game.questions.length, 16);
        assert.ok(attempt(game, q.i).correct);
        nextQuestion(game);
      }
      assert.equal(game.first, firstMiss);
      assert.equal(game.pos, game.questions.length);
    }
  }
});

test("Sound garden retains its original extra practice card on a miss", () => {
  const game = beginGame(fresh(), "sounds", 0, () => 0.33);
  assert.equal(game.questions.length, 14);
  miss(game);
  assert.equal(game.questions.length, 15);
  assert.equal(game.questions[4].review, true);
});
