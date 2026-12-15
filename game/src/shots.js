// Screenshot states (?shot=cover|market|greenhouse|lighthouse): real
// mid-hunt states, set up deterministically so every render shows the
// twin pictures, the found rings, several still hiding and the counter.

import { SCENES } from './scenes.js';
import { startScene } from './state.js';

function foundFirst(g, ids) {
  for (const id of ids) g.found.add(id);
}

function pastResults(g, count) {
  const left = [61, 38, 44, 29, 52];
  const stars = [3, 2, 3, 2, 3];
  for (let i = 0; i < count; i++) {
    g.results[i] = {
      name: SCENES[i].name, diffs: SCENES[i].diffs.length,
      secondsLeft: left[i], wrong: i % 3, hints: i % 2,
      stars: stars[i], bonus: 80,
    };
  }
}

export function applyShot(g, shot) {
  g.t = 7.4;
  g.cursor.side = -1;
  g.unlocked = 6;
  if (shot === 'cover') {
    startScene(g, 0);
    foundFirst(g, ['sail-colour', 'cat-gone', 'flag-colour', 'pier-sign']);
    g.score = 1580; g.streak = 4; g.timeLeft = 96; g.blinkMeter = 7.2;
    g.magnifier = true;
    g.mouse = { x: 1086, y: 356 };
    g.marks = [{ x: 458, y: 435, side: 1, at: 6.9, label: 'the quay cat slipped away', points: 182 }];
    g.message = 'Found: the quay cat slipped away. +182';
    g.messageUntil = 999;
  } else if (shot === 'market') {
    startScene(g, 1);
    pastResults(g, 1);
    foundFirst(g, ['clock-hands', 'melon', 'cheese-gone', 'cat-gone']);
    g.score = 3020; g.streak = 4; g.timeLeft = 74; g.blinkMeter = 6.4;
    g.hintTarget = 'awning-colour'; g.hintStage = 2;
    g.message = 'Hint: the dashed ring has it. Press H no more.';
    g.messageUntil = 999;
  } else if (shot === 'greenhouse') {
    startScene(g, 3);
    pastResults(g, 3);
    foundFirst(g, ['hanger-colour', 'sunflower', 'can-colour', 'fern-sign']);
    g.score = 6410; g.streak = 4; g.timeLeft = 104; g.blinkMeter = 7.6;
    g.marks = [{ x: 444, y: 378, side: 1, at: 6.9, label: 'a sunflower grew overnight', points: 214 }];
    g.message = 'Found: a sunflower grew overnight. +214';
    g.messageUntil = 999;
  } else if (shot === 'lighthouse') {
    startScene(g, 5);
    pastResults(g, 5);
    foundFirst(g, ['extra-gull', 'stripe-count', 'door-colour', 'chimney-smoke', 'sail-colour', 'cat-gone']);
    g.score = 9270; g.streak = 6; g.timeLeft = 71; g.blinkMeter = 8;
    g.marks = [{ x: 144, y: 396, side: 0, at: 6.9, label: 'the roof cat slipped away', points: 238 }];
    g.message = 'Found: the roof cat slipped away. +238';
    g.messageUntil = 999;
  } else if (shot === 'observatory' || shot === 'platform') {
    const index = shot === 'observatory' ? 2 : 4;
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, SCENES[index].diffs.slice(0, 4).map((diff) => diff.id));
    g.score = 5000; g.streak = 3; g.timeLeft = 100;
    g.message = SCENES[index].blurb;
    g.messageUntil = 999;
  } else if (shot === 'cleared') {
    startScene(g, 5);
    pastResults(g, 5);
    g.results[5] = {
      name: SCENES[5].name, diffs: SCENES[5].diffs.length,
      secondsLeft: 33, wrong: 1, hints: 1, stars: 3, bonus: 80,
    };
    foundFirst(g, SCENES[5].diffs.map((diff) => diff.id));
    g.score = 10940; g.streak = 6; g.timeLeft = 33;
    g.mode = 'campaign';
    g.message = 'Postcard cleared.';
    g.messageUntil = 999;
  }
}
