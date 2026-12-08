// Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Writes the 278-character formula to /output/entry.txt (or MAKEFUN_OUTPUT_DIR).
// Deterministic: no input, no network, no randomness — two runs, same bytes.
// Gate per RULES: entry.txt must be UTF-8 text of 1 to 280 characters.
// Formula distilled from the BeginiToh Clips pipeline: WHY/HOW hook, 3-6s beats
// (London Bridge held 79% average view duration vs 49% for Lustig), word-by-word
// captions, CapCut TTS, 9:16 30fps, no music — applied beat by beat to the
// "I Let My AI Farm a Testnet While I Slept" example Short.
// Character count verified with wc: 278 chars + trailing newline = 279 bytes,
// inside the 1-280 gate even if the scorer counts the newline.
import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const formula = '0-2s WHY/HOW? over payoff; answer held. Word-by-word bold, yellow=nums, low 3rd. New visual 3-6s (79% ret.); re-hook @15s; end pays loop. CapCut TTS 9:16/30fps; cut/sentence; no music. EX: 06:00 alarm, balance up; 02:00/03:30/05:00 1 line; fail; now+next? Same hook, new payoff.';

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, formula + '\n', 'utf8');
