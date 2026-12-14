# SlotTracker AI — iPhone-first MVP

A Next.js starter project for tracking multiple slot games, session wagers, payouts, observed RTP, win frequency, net results and payout volatility.

## Important iPhone limitation

A normal iOS website cannot continuously capture or inspect another app's live screen. The intended workflow is:

1. Record gameplay using the iPhone's built-in Screen Recording control.
2. Import the saved video from Photos into SlotTracker.
3. Extract selected frames in a video-processing step.
4. Recognize candidate stake/payout/result values using OCR and game-specific screen layouts.
5. Present detections for user review before saving them.

This repository includes the dashboard, manual verified-spin entry, calculations and CSV export. Video selection is currently a UI placeholder; it does not yet parse video or run OCR.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Publish with GitHub and Vercel

1. Create a GitHub repository named `slottracker-ai`.
2. Upload the contents of this folder to the repository (not the ZIP file itself).
3. Import the repository into Vercel.
4. Deploy using the default Next.js settings.

## Analytics definitions

- Observed session RTP = total recorded payouts / total recorded wagers × 100.
- Win frequency = spins with payout greater than zero / total recorded spins × 100.
- Net result = total payouts − total wagers.
- Payout standard deviation describes dispersion in recorded payouts; it is not a prediction.

A short session can differ greatly from theoretical RTP. Independent RNG spins cannot be forecast from previous outcomes.

## Planned milestones

1. Persist sessions and spins locally, then add Supabase authentication/database.
2. Add video upload endpoint and safe file-size/duration limits.
3. Extract frames with FFmpeg in a server-side worker.
4. Add OCR and configurable per-game screen templates.
5. Add a human review queue to correct OCR errors before analytics update.
6. Add PWA install support and optional cloud sync.

## Suggested database tables

- `profiles`: user account metadata
- `games`: provider, title, currency, optional published RTP reference
- `sessions`: game, start/end time, opening/closing balance
- `spins`: session, timestamp, stake, payout, source frame, verification status
- `recordings`: storage key, duration, processing status

Store currency and amounts consistently. Keep original extracted frame references for auditability. Do not store casino passwords, session tokens, or attempt to bypass game security.
