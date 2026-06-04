# TESDA Skills Passport

TESDA Skills Passport is a blockchain certificate MVP for technical and vocational credentials. It lets TESDA and accredited training centers issue portable worker profiles with course, training center, completion date, trainer signature hash, skill level, assessment hash, expiry date, and revocation status.

## Core Idea

Instead of only checking whether a certificate number exists, this project adds practical skills context. Employers can see whether the worker is bronze, silver, or gold level, whether a trainer signed the completion, and whether assessment evidence was hashed when the certificate was issued.

## Features

- Public TESDA skills passport verification
- Bronze, silver, and gold certificate levels
- Trainer signature hash verification
- Assessment evidence hash
- OFW-ready certificate profile for overseas employers
- Soroban contract for issuance, trainer proof, revocation, and ZK nullifiers
- Crew batch verification simulation

## Project Structure

```text
app/
  api/tesda/passport/route.ts     Skills passport builder endpoint
  api/payments/quote/route.ts     Paid verifier quote
  api/stellar/ledger/route.ts     Stellar RPC health check
  api/verify/route.ts             Local proof verifier
components/
  MvpConsole.tsx                  TESDA verification dashboard
contracts/
  SkillsCertificate/              Soroban certificate contract
skills-passport/
  skill-passport.ts               Skill passport payload builder
data/
  project.ts                      Demo certificates and UI config
lib/
  stellar.ts, credential.ts, standards.ts, zk.ts
```

## Stellar Details

- Network: Stellar testnet
- RPC: `https://soroban-testnet.stellar.org`
- Contract module: `SkillsCertificate`
- Local contract alias: `CTESDA-SKILL-34`
- Asset rails: XLM for fees, USDC SAC for paid verification APIs
- Required deployment variable: `NEXT_PUBLIC_STELLAR_CONTRACT_ID`

After deployment, set the real contract ID in `.env.local`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create `.env.local`:

```bash
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_RPC_URL=https://soroban-testnet.stellar.org
NEXT_PUBLIC_STELLAR_CONTRACT_ID=your_deployed_contract_id
```

## Soroban Contract

```bash
cd contracts/SkillsCertificate
cargo test
```

Important functions:

- `issue_skill_passport`
- `get_skill_passport`
- `verify_trainer_signature`
- `revoke_certificate`
- `register_zk_nullifier`

## Passport API Example

```bash
POST /api/tesda/passport
```

## Track

Social impact, workforce trust, and OFW portability.

## Team

RealliveNase
