# QuietNote — encrypted local-first notes

An original, browser-native experiment in private note storage, client-side encryption, vector clocks and Operational Transformation.

## Run

Serve this directory from localhost (for example `python3 -m http.server 8000`) and open `http://localhost:8000`. Web Crypto and IndexedDB are browser APIs; HTTPS/localhost is recommended. No build step or third-party runtime dependency is required.

## Current scope

- Browser UI with note list, search, editor and autosave.
- AES-256-GCM via Web Crypto; PBKDF2-SHA-256 key derivation (600,000 iterations).
- Local persistence via IndexedDB; a per-vault salt is stored with each encrypted record.
- Educational vector-clock helpers and a deliberately limited OT insert/delete transform.
- Worker-based block diff experiment.

## Honest limitations

This version is local-only. It does **not** include a sync server, multi-device transport, robust conflict recovery, clock-drift pause UI, 15 MB enforcement, or a verified 800/10,000-note benchmark. The OT implementation is intentionally narrow and is not a production collaborative editor. Security review is outstanding. Do not treat this experiment as audited secure storage.

## Tests

Run `node --test tests/*.test.mjs` (Node.js 18+). Browser integration and adversarial sync tests are not yet implemented.

## License

MIT. Application code in this repository is newly authored for this experiment; no third-party source is bundled. This is a good-faith licensing statement, not a legal guarantee. External platform APIs and browser implementations are not relicensed.
