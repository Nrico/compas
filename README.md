![Compás playing the falseta of an alegrías: a grid of palmas, cajón, guitar and bass clips, with the 12-count circle on count 7](images/compas.jpg)

# Compás

A flamenco band you direct, in your browser. Palmas, cajón, guitar and bass stay on the compás while you move them through a song.

### [Open Compás](https://nrico.github.io/compas/)

Press **Start**, then the space bar. Three starter songs are waiting: a rumba, a soleá and an alegrías.

## What you can do

- **Move through a song.** Each column is a scene (salida, letra, falseta…). Launch one and the band changes together on the next compás.
- **Call a llamada or a cierre.** Everyone hits the accents together, then the next scene starts or the song ends.
- **Change the rhythm.** Thirteen rhythms, from soleá to tanguillos, with every clap and cajón hit open to editing. The players can improvise a little, or a lot.
- **Play it at any speed.** The guitar and bass are written notes, not recordings, so they follow the tempo.
- **Add your own loops.** Drop in audio files, or record from a microphone. They stay in your browser. **Export** saves a song with its audio in one file.

| Key | |
|---|---|
| Space | play or stop |
| 1 to 8 | launch a scene |
| ← → | previous or next scene |
| L / C | llamada / cierre |
| R | record |

## With a MIDI keyboard

Use Chrome or Edge and say yes when the browser asks. Compás was made around a Novation Launchkey Mini MK3: the pads launch scenes and play live palmas, the knobs mix, and the keys play a nylon-string guitar. Keys on other MIDI keyboards should play too, and the main buttons can be reassigned under **Button mapping / learn**.

## Run it yourself

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Then open http://localhost:8000. There is no build step.

- `docs/index.html` is the app.
- `docs/riffs.js` holds the guitar and bass phrases as plain lists of notes. Add one there and it shows up on the page.
- `test/render.js` plays a whole song silently and reports its length, levels and any clipping.

## Credits and licence

Compás is built on [A Compás](https://acompas.org) ([source](https://gitlab.com/acompas/acompas)), the flamenco metronome by Olivier Ricordeau and Jérémie Sieffert, © 2014–2023. The palo patterns and the way the palmas improvise come from it, changed and extended here in 2026. Like A Compás, this project is under the [AGPL-3.0](LICENSE).

The palmas, pitos, nudillos, cajón, click and jaleo recordings are also from A Compás, which releases its recordings as [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The jaleos are the voice of Aziz Andry. The guitar, bass and udu are generated in code.
