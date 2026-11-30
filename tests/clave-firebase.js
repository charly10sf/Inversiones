// Una sola clave de Firebase de imitación para todas las pruebas del Worker (30 nov). El Worker guarda las claves de
// Firebase en memoria y, con un kid que no conoce, no las vuelve a pedir hasta 30 s después (worker/src/index.js,
// claveFB). Cada archivo traía la suya: si worker-claude o worker-correo iban antes en el mismo proceso, la de
// worker.spec no estaba y el saldo salía sin permiso (en «Pruebas» fallaba según el reparto y pasaba al reintentar).
import { generateKeyPairSync } from 'node:crypto';

export const KID = 'k-pruebas';
export const fb = generateKeyPairSync('rsa', { modulusLength: 2048 });
export const jwk = { ...fb.publicKey.export({ format: 'jwk' }), kid: KID, alg: 'RS256', use: 'sig' };
