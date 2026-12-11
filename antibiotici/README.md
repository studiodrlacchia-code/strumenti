# Antibiotici: Quaderni ASL TO4

Database consultabile estratto da cinque Quaderni dell'ASL TO4 per i MMG (2026). Apri `index.html` nel browser: ricerca libera senza accenti, schede Schemi, Farmaci, Schede, Da verificare. Funziona offline, anche da iPhone.

Online (GitHub Pages, repo pubblico `strumenti`): https://studiodrlacchia-code.github.io/strumenti/antibiotici/ — v.1.1 dell'11/12/2026 (aggiunto Q04 sulle zecche, revisione del Q05). Questa cartella è l'archivio: si modifica qui, poi si copia nel repo (cartella `antibiotici/`).

## File

- `dati.json`: unica fonte. Si modifica solo questo.
- `template.html`: pagina con la logica di ricerca.
- `build.py`: `python build.py` incorpora i dati nel template e produce `index.html`.

## Fonti

| ID | Quaderno | Data |
|----|----------|------|
| Q01 | 01/2026, Terapia antibiotica empirica nell'adulto (principi generali) | gennaio 2026 |
| Q02 | 2/2026, Terapia antibiotica delle IVU nell'adulto | marzo 2026 |
| Q03 | Profilassi antibiotica dell'endocardite batterica (copertina «2/2025», file «03») | giugno 2026 |
| Q04 | La gestione delle punture di zecca (copertina «03/2026», file «04») | agosto 2026 |
| Q05 | 5/2026, Terapia antibiotica delle CAP nell'adulto | 2026 |

I PDF non sono copiati qui. Ogni riga porta quaderno e pagina; fa fede il PDF.

## Regole di compilazione

- Dosi e durate come nel quaderno, senza correzioni. Dove il PDF è ambiguo, la riga lo dice e la voce compare in «Da verificare».
- `principi` collega le righe di schema alla scheda Farmaci (chiavi in minuscolo, come in `farmaci[].key`).
- Un quaderno nuovo o una nuova edizione: aggiungere la fonte in `meta.fonti`, le righe in `schemi`, le schede in `schede`, poi `python build.py`.
- Nessun dato di pazienti, mai.
