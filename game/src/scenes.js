// The six postcards, in hunt order. Each difference names the element
// that changes on the right-hand picture, where it sits, and how close
// a click must land. Later postcards hide more, and hide it smaller.

import { paintHarbour, paintMarket } from './scenes-harbour-market.js';
import { paintObservatory, paintGreenhouse } from './scenes-observatory-greenhouse.js';
import { paintPlatform, paintLighthouse } from './scenes-platform-lighthouse.js';

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const SCENES = [
  {
    id: 'harbour', name: 'Harbour at Dusk', paint: paintHarbour, seconds: 165, grade: 'Gentle',
    blurb: 'The ferry has gone. The cat has not.',
    diffs: [
      d('extra-gull', 196, 168, 40, 'one gull too many'),
      d('lighthouse-stripe', 533, 318, 42, 'a lighthouse stripe is missing'),
      d('dark-window', 185, 283, 36, 'a lit window went dark'),
      d('sail-colour', 168, 378, 52, 'the big sail changed colour'),
      d('pier-sign', 70, 465, 52, 'the pier number changed'),
      d('cat-gone', 458, 435, 42, 'the quay cat slipped away'),
      d('flag-colour', 218, 233, 36, 'the rooftop flag changed colour'),
      d('extra-fisher', 252, 512, 44, 'a second fisher appeared'),
      d('barrel-gone', 197, 523, 40, 'a quay barrel rolled away'),
    ],
  },
  {
    id: 'market', name: 'Market Morning', paint: paintMarket, seconds: 165, grade: 'Warm',
    blurb: 'Cheese, corn, and somebody is lying about the time.',
    diffs: [
      d('extra-bird', 330, 118, 38, 'one bird too many'),
      d('clock-hands', 300, 188, 40, 'the tower clock tells a different time'),
      d('melon', 130, 392, 42, 'a melon joined the tomatoes'),
      d('awning-colour', 301, 337, 56, 'the middle awning changed colour'),
      d('cheese-gone', 344, 416, 40, 'the cheese wheel is gone'),
      d('market-sign', 300, 481, 54, 'the market sign lost a word'),
      d('cat-gone', 64, 478, 40, 'the crate cat slipped away'),
      d('extra-shopper', 318, 518, 44, 'a third shopper appeared'),
      d('price-sign', 540, 471, 44, 'the flower price changed'),
    ],
  },
  {
    id: 'observatory', name: 'Observatory Hill', paint: paintObservatory, seconds: 180, grade: 'Keen',
    blurb: 'Nine differences, and the owl saw all of them.',
    diffs: [
      d('moon-bite', 505, 85, 50, 'something took a bite of the moon'),
      d('star-gone', 186, 82, 38, 'a constellation star went out'),
      d('village-light', 120, 414, 40, 'one village light burns brighter'),
      d('dark-window', 408, 425, 36, 'an observatory window went dark'),
      d('telescope-tilt', 452, 318, 52, 'the telescope swung to a new star'),
      d('lantern-gone', 466, 468, 42, 'a path lantern is missing'),
      d('hill-sign', 248, 499, 56, 'the hill sign lost its number'),
      d('owl-gone', 96, 424, 40, 'the owl left the pine'),
      d('second-comet', 368, 150, 44, 'a second comet crossed'),
    ],
  },
  {
    id: 'greenhouse', name: 'The Greenhouse', paint: paintGreenhouse, seconds: 180, grade: 'Thorny',
    blurb: 'Everything here is growing, including the differences.',
    diffs: [
      d('hanger-colour', 300, 242, 52, 'the middle hanging plant bloomed pink'),
      d('sunflower', 444, 378, 46, 'a sunflower grew overnight'),
      d('can-colour', 278, 500, 48, 'the watering can changed colour'),
      d('drops', 206, 505, 40, 'the can is dripping'),
      d('fern-sign', 415, 505, 58, 'the fern sign lost its arrow'),
      d('extra-butterfly', 461, 356, 42, 'a second butterfly moved in'),
      d('cat-gone', 96, 514, 42, 'the greenhouse cat slipped away'),
      d('crate-gone', 159, 519, 42, 'a crate is missing'),
      d('extra-hanger', 225, 322, 46, 'a pink plant hung itself up'),
    ],
  },
  {
    id: 'platform', name: 'The Night Platform', paint: paintPlatform, seconds: 195, grade: 'Midnight',
    blurb: 'Last train, ten lies, one cat who lives here.',
    diffs: [
      d('moon-bite', 78, 68, 44, 'something took a bite of the moon'),
      d('dark-window', 483, 247, 42, 'a station window went dark'),
      d('station-sign', 465, 365, 62, 'the station sign lost its platform'),
      d('clock-hands', 150, 168, 44, 'the platform clock jumped ahead'),
      d('passenger-gone', 218, 362, 42, 'the passenger left her seat'),
      d('lantern-gone', 574, 424, 46, 'a platform lamp is missing'),
      d('cat-gone', 479, 410, 42, 'the station cat slipped away'),
      d('suitcase', 154, 432, 44, 'a suitcase appeared on the bench'),
      d('extra-traveller', 516, 484, 46, 'a second traveller appeared'),
      d('poster-word', 151, 261, 52, 'the poster changed its mind'),
    ],
  },
  {
    id: 'lighthouse', name: 'The Last Postcard', paint: paintLighthouse, seconds: 210, grade: 'Last light',
    blurb: 'Weather coming in. Eleven differences before it lands.',
    diffs: [
      d('extra-gull', 452, 196, 38, 'one gull too many'),
      d('stripe-count', 305, 317, 48, 'a lighthouse stripe is missing'),
      d('door-colour', 296, 397, 38, 'the lighthouse door changed colour'),
      d('dark-window', 305, 281, 36, 'the lamp-room window went dark'),
      d('chimney-smoke', 188, 380, 48, 'the cottage chimney is smoking'),
      d('sail-colour', 518, 464, 46, 'the rowing boat sail changed colour'),
      d('cat-gone', 144, 396, 40, 'the roof cat slipped away'),
      d('rock-sign', 522, 541, 62, 'the warning sign lost its ending'),
      d('crate-gone', 48, 528, 42, 'a crate is missing'),
      d('extra-barrel', 351, 532, 42, 'a second barrel appeared'),
      d('buoy-gone', 70, 430, 42, 'the harbour buoy drifted off'),
    ],
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
