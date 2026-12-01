import ed01 from './ed01.js';
import ed02 from './ed02.js';
import ed03 from './ed03.js';
import ed04 from './ed04.js';
import ed05 from './ed05.js';
import ed06 from './ed06.js';
import ed07 from './ed07.js';

import sim01 from '../sim-ed01.json';
import sim02 from '../sim-ed02.json';
import sim03 from '../sim-ed03.json';
import sim04 from '../sim-ed04.json';
import sim05 from '../sim-ed05.json';
import sim06 from '../sim-ed06.json';
import sim07 from '../sim-ed07.json';

const sims = { ed01: sim01, ed02: sim02, ed03: sim03, ed04: sim04, ed05: sim05, ed06: sim06, ed07: sim07 };
export const editions = [ed07, ed06, ed05, ed04, ed03, ed02, ed01].map((e) => ({ ...e, sim: sims[e.simId] }));
export const categories = [...new Set(editions.map((e) => e.category))];
