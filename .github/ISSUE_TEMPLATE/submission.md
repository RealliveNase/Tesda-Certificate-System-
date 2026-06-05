---
name: StellarX Submission
about: Submit TESDA Skills Passport for judging
title: "Team #__ - TESDA Skills Passport"
labels: submission
assignees: ""
---

## Project Name
TESDA Skills Passport

## One-Line Description
A Stellar certificate system that lets TESDA and accredited centers issue verifiable skills passports with trainer signatures, skill levels, and assessment proof.

## Track
Track 5 Social Impact

## Problem It Solves
Forged TESDA certificates can put people in safety-critical jobs without real training, especially in electrical, welding, plumbing, and construction work. Employers and overseas agencies need a fast way to confirm whether a worker actually completed accredited training. This project gives workers a portable certificate profile and gives employers instant proof of skill level, training center, trainer signature, and revocation status.

## How It Uses Stellar
The MVP uses Stellar testnet and a Soroban contract named `SkillsCertificate`. The contract issues skill passports with worker name, course, training center, completion date, trainer signature hash, assessment evidence hash, bronze/silver/gold skill level, expiry date, and status. It also supports trainer signature verification, certificate revocation, and ZK nullifier registration. The app includes Stellar RPC status checks, QR-style verification UX, and x402-style paid verification quotes.

## GitHub Repository
https://github.com/RealliveNase/Tesda-Certificate-System-

## Network & Deployment
- Network: testnet
- Live app URL (if any): runs locally — see README
- Contract IDs / asset issuers (if any): Contract source included in `contracts/SkillsCertificate`; deploy to Stellar testnet and set `NEXT_PUBLIC_STELLAR_CONTRACT_ID`. Asset rail prepared for XLM and testnet USDC SAC.

## Team
- RealliveNase — @RealliveNase

## Novelty Note (optional, for bonus points)
This MVP adds practical skill context, not just certificate existence. The worker profile includes skill rating, trainer proof, assessment hash, expiry, revocation status, and OFW-ready verification so foreign employers can trust Philippine technical credentials.

## Anything Else
Current limitation: trainer and TESDA center registries are modeled locally. Next step is TESDA regional issuer onboarding, worker wallet profiles, QR certificates, and employer crew batch verification.
