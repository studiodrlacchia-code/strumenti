/* ELENCHI DEL MODULO POCUS
   Si modificano solo le righe tra i due apici rovesciati ( ` ).
   Non usare quel carattere dentro il testo. Le colonne sono separate da |

   QUESITI:   attivo (si / no) | distretto | quesito
   - per sbloccare un quesito: cambiare "no" in "si"
   - per aggiungerne uno: copiare una riga e modificarla

   ESECUTORI: nome | email
*/

window.ELENCO_QUESITI = `
si | Addome              | Residuo post-minzionale? (non la ritenzione acuta)
si | Addome              | Ascite?
si | Torace              | Versamento pleurico?
si | Addome              | Idronefrosi?
si | Addome              | Colelitiasi?
si | Cuore               | Vena cava inferiore dilatata (congestione)?
no | Cuore               | Versamento pericardico?
no | Torace              | Segni di congestione polmonare (linee B), nei pazienti con scompenso noto?
no | Addome              | Aneurisma dell'aorta addominale?
no | Muscoloscheletrico  | Cisti di Baker?
no | Parti molli         | Raccolta, ascesso, ematoma sottocutaneo?
no | Cuore               | Funzione sistolica visivamente ridotta? (solo esecutori con formazione cardiaca specifica)
`;

window.ELENCO_ESECUTORI = `
Esecutore 1 | esecutore1@example.invalid
Esecutore 2 | esecutore2@example.invalid
Esecutore 3 | esecutore3@example.invalid
`;
