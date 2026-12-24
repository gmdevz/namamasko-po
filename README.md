# Namamasko Po!
Mobile-first static Christmas web app, built with Vite and vanilla JavaScript.

## Run locally
Install Node.js 22 LTS (or compatible version), then run `npm install` and `npm run dev`. Open the URL printed by Vite.

## Included assets
- `public/images/qr-code.png`: cropped from the supplied GoTyme screenshot, preserving the QR and white margins. Verify with your payment app before sharing.
- `public/audio/ang-pasko-ay-sumapit.mp3`: supplied acoustic karaoke recording. Confirm publication rights before deployment. Audio starts on a user tap and loops.

## Deploy
Run `npm run build` to generate `dist/`. On Vercel import the repository, select Vite, and use `dist` as output directory. No backend needed. The QR image will be publicly accessible to visitors.

Animations are decorative rather than synchronized to audio. Reduced-motion preferences are respected.
