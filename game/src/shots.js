// Screenshot states (?shot=cover|market|observatory|cleared): real
// mid-hunt states, set up deterministically so every render shows the
// twin pictures, the found rings and the counter in one frame.

import { SCENES } from './scenes.js';
import { startScene } from './state.js';

function foundFirst(g, ids) {
  for (const id of ids) g.found.add(id);
}

export function applyShot(g, shot) {
  g.t = 7.4;
  g.cursor.side = -1;
  if (shot === 'cover') {
    startScene(g, 0);
    g.unlocked = 6;
    foundFirst(g, ['sail-colour', 'cat-gone', 'flag-colour']);
    g.score = 1240; g.streak = 3; g.timeLeft = 96;
    g.marks = [{ x: 458, y: 435, side: 1, at: 6.9, label: 'the quay cat slipped away', points: 182 }];
    g.message = 'Found: the quay cat slipped away. +182';
    g.messageUntil = 999;
  } else if (shot === 'market') {
    startScene(g, 1);
    g.unlocked = 6;
    g.results[0] = { name: SCENES[0].name, diffs: 8, secondsLeft: 61, wrong: 1, hints: 0, stars: 3, bonus: 122 };
    foundFirst(g, ['clock-hands', 'melon', 'cheese-gone', 'cat-gone']);
    g.score = 2680; g.streak = 4; g.timeLeft = 74;
    g.hintTarget = 'awning-colour'; g.hintStage = 1;
    g.message = 'Hint: look in the glowing quarter. Press H again to ring it.';
    g.messageUntil = 999;
  } else if (shot === 'observatory') {
    startScene(g, 2);
    g.unlocked = 6;
    g.results[0] = { name: SCENES[0].name, diffs: 8, secondsLeft: 61, wrong: 1, hints: 0, stars: 3, bonus: 122 };
    g.results[1] = { name: SCENES[1].name, diffs: 8, secondsLeft: 38, wrong: 2, hints: 1, stars: 2, bonus: 76 };
    foundFirst(g, ['moon-bite', 'star-gone', 'telescope-tilt', 'owl-gone', 'hill-sign']);
    g.score = 4310; g.streak = 5; g.timeLeft = 88;
    g.message = 'Found: the hill sign lost its number. +214';
    g.messageUntil = 999;
  } else if (shot === 'greenhouse' || shot === 'platform' || shot === 'lighthouse') {
    const index = { greenhouse: 3, platform: 4, lighthouse: 5 }[shot];
    startScene(g, index);
    g.unlocked = 6;
    foundFirst(g, SCENES[index].diffs.slice(0, 3).map((diff) => diff.id));
    g.score = 5000; g.streak = 3; g.timeLeft = 100;
    g.message = SCENES[index].blurb;
    g.messageUntil = 999;
  } else if (shot === 'cleared') {
    startScene(g, 5);
    g.unlocked = 6;
    SCENES.forEach((s, i) => {
      g.results[i] = {
        name: s.name, diffs: s.diffs.length,
        secondsLeft: [61, 38, 44, 29, 52, 33][i],
        wrong: [1, 2, 0, 3, 1, 2][i], hints: [0, 1, 0, 1, 0, 1][i],
        stars: [3, 2, 3, 2, 3, 3][i], bonus: 80,
      };
    });
    foundFirst(g, SCENES[5].diffs.map((diff) => diff.id));
    g.score = 9640; g.streak = 6; g.timeLeft = 33;
    g.mode = 'campaign';
    g.message = 'Postcard cleared.';
    g.messageUntil = 999;
  }
}
