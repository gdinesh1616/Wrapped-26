# Audio Assets Guide

Place Praneeth's voice note recording in this directory (`public/assets/audio/`) when ready, for example:

- `praneeth-voice-note.mp3` (or `.m4a` / `.wav` / `.ogg`)

Then open `src/data/messages.js` and set:

```js
audioSrc: 'assets/audio/praneeth-voice-note.mp3'
```

on the `praneeth-voice-note` entry. Vite will bundle and resolve subpath URLs automatically.
