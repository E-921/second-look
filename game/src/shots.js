// Screenshot states (?shot=cover|fairground|aquarium|lighthouse, or
// any postcard id): real mid-hunt states, set up deterministically so
// every render shows the twin pictures, the found rings, several
// still hiding, the twelve-postcard strip and the way of playing.

import { SCENES } from './scenes.js';
import { startScene } from './state.js';

function foundFirst(g, ids) {
  for (const id of ids) g.found.add(id);
}

function pastResults(g, count) {
  const left = [61, 38, 44, 29, 52, 47, 36, 41, 33, 39, 45];
  const stars = [3, 2, 3, 2, 3, 2, 3, 2, 3, 2, 3];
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
  g.unlocked = SCENES.length;
  if (shot === 'cover') {
    startScene(g, 0);
    foundFirst(g, ['sail-colour', 'cat-gone', 'flag-colour', 'pier-sign']);
    g.score = 1580; g.streak = 4; g.timeLeft = 96; g.blinkMeter = 7.2;
    g.magnifier = true;
    g.mouse = { x: 1086, y: 356 };
    g.marks = [{ x: 458, y: 435, side: 1, at: 6.9, label: 'the quay cat slipped away', points: 182 }];
    g.message = 'Found: the quay cat slipped away. +182';
    g.messageUntil = 999;
  } else if (shot === 'fairground') {
    const index = SCENES.findIndex((s) => s.id === 'fairground');
    g.playMode = 'daily';
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, ['cabin-colour', 'tent-flag', 'horse-colour', 'cat-gone', 'sign-word']);
    g.score = 6840; g.streak = 5; g.timeLeft = 88; g.blinkMeter = 6.8;
    g.marks = [{ x: 338, y: 356, side: 1, at: 6.9, label: 'a carousel horse turned purple', points: 226 }];
    g.message = 'Found: a carousel horse turned purple. +226';
    g.messageUntil = 999;
  } else if (shot === 'aquarium') {
    const index = SCENES.findIndex((s) => s.id === 'aquarium');
    g.playMode = 'mastery';
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, ['extra-fish', 'jellyfish-colour', 'turtle-gone', 'chest-open', 'cat-gone']);
    g.score = 11980; g.streak = 5; g.timeLeft = 64; g.blinkMeter = 7.6;
    g.magnifier = true;
    g.mouse = { x: 958, y: 598 };
    g.marks = [{ x: 302, y: 486, side: 0, at: 6.9, label: 'the treasure chest is open', points: 341 }];
    g.message = 'Found: the treasure chest is open. +341';
    g.messageUntil = 999;
  } else if (shot === 'lighthouse') {
    const index = SCENES.length - 1;
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, ['extra-gull', 'stripe-count', 'door-colour', 'chimney-smoke', 'sail-colour', 'cat-gone']);
    g.score = 16420; g.streak = 6; g.timeLeft = 71; g.blinkMeter = 8;
    g.marks = [{ x: 144, y: 396, side: 0, at: 6.9, label: 'the roof cat slipped away', points: 238 }];
    g.message = 'Found: the roof cat slipped away. +238';
    g.messageUntil = 999;
  } else if (shot === 'cleared') {
    const index = SCENES.length - 1;
    startScene(g, index);
    pastResults(g, index);
    g.results[index] = {
      name: SCENES[index].name, diffs: SCENES[index].diffs.length,
      secondsLeft: 33, wrong: 1, hints: 1, stars: 3, bonus: 80,
    };
    foundFirst(g, SCENES[index].diffs.map((diff) => diff.id));
    g.score = 18940; g.streak = 6; g.timeLeft = 33;
    g.mode = 'campaign';
    g.message = 'Postcard cleared.';
    g.messageUntil = 999;
  } else {
    const index = SCENES.findIndex((s) => s.id === shot);
    if (index < 0) return;
    startScene(g, index);
    pastResults(g, index);
    foundFirst(g, SCENES[index].diffs.slice(0, 4).map((diff) => diff.id));
    g.score = 900 * (index + 1); g.streak = 3; g.timeLeft = 100;
    g.message = SCENES[index].blurb;
    g.messageUntil = 999;
  }
}
