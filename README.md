# New Year 2027 Surprise Link — Madam Ji

A single-page, mobile-first interactive New Year 2027 starry-night experience made for **Madam Ji**, from **Samyak ❤️**.

## What's Inside
1. **Lifafa (Envelope)** — Wax-sealed envelope (`"Madam Ji, tumhare liye"` / `"Ek surprise hai..."`)
2. **Dil Banao** — Trace the glowing dotted pink heart from the white dot
3. **Darwaza Kholo** — Open the arched wooden door with warm light pouring out to reveal an honest, zero-pressure New Year message
4. **Har Taare Mein Yaad** — Constellation of 5 glowing stars revealing little favourite moments
5. **Jugnu Pakdo** — Catch 5 glowing fireflies into a glass jar to read 5 things admired about her
6. **Vaade Wali Lantern** — Press & hold (or blow into the microphone) to send a respectful promise skyward
7. **Countdown & Finale** — 3-2-1 countdown into interactive canvas fireworks (`"Happy New Year 2027 Madam Ji"`)
8. **Hamare Vaade** — Promise & reply card with WhatsApp reply and 1080×1350 PNG download

## Adding Your Own Song (`music.mp3`)
The app automatically checks for **`music.mp3`** in the same folder as `index.html`:
- If `music.mp3` exists → plays your song on loop with smooth fade-in and a top-right mute/unmute button (starts automatically on load or on the first tap on mobile browsers).
- If `music.mp3` is missing → smoothly falls back to the built-in romantic Web Audio music-box melody.

**To upload on GitHub:**
1. Open the repo on GitHub → click **Add file** → **Upload files**.
2. Rename your song file to **`music.mp3`** and upload it next to `index.html`.
3. Click **Commit changes** — done! (Optional: add `&start=30` to the link to start the song at 30 seconds, e.g. `?wa=91XXXXXXXXXX&start=30`.)

## Optional URL Parameters
- `?wa=91XXXXXXXXXX` — routes Madam Ji's WhatsApp reply directly to your chat without storing your number in the repo.
- `?start=30` — starts `music.mp3` from a chosen second (e.g., chorus).
- `?theme=rose-night` — switches theme (`midnight-gold`, `rose-night`, `emerald-aurora`, `velvet-ember`).
- `?music=https://...` — optional direct audio URL override.

## Live Direct Link (GitHub Pages)
After pushing to GitHub:
1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch** → branch `main`, folder `/ (root)`.
3. Save — share `https://<username>.github.io/<repo-name>/?wa=91XXXXXXXXXX` with Madam Ji.
