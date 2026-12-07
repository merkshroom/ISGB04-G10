import { Zontyp } from './Zontyp.js';
import { ZontypA } from './ZontypA.js';
import { ZontypB } from './ZontypB.js';
import { Boende } from './Boende.js';
import { Laddzon } from './Laddzon.js';

Zontyp.register.set('A', ZontypA);
Zontyp.register.set('B', ZontypB);
Zontyp.register.set('BOENDE', Boende);
Zontyp.register.set('LADD', Laddzon);

export { Zontyp, ZontypA, ZontypB, Boende, Laddzon };
