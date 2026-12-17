# EAC 4 – Biblioteca 📚

## Funcionalitats addicionals

He implementat dues funcionalitats addicionals a l'aplicació:

### 1. Comprovació de la connexió

He afegit una comprovació automàtica de la connexió amb el servidor cada 500 mil·lisegons.

Quan no hi ha connexió:
- Apareix un missatge d'avís.
- S'oculta la biblioteca.
- Es desactiva el botó per afegir llibres.

Quan es recupera la connexió, el missatge desapareix i el botó torna a estar disponible.

### 2. Comptador estadístic

He afegit un comptador dinàmic que mostra:
- El nombre total de llibres.
- Els llibres disponibles.
- Els llibres que estan en préstec.

Les dades s'actualitzen automàticament quan s'afegeix, s'elimina o es modifica un llibre.