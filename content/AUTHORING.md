# Docs authoring policy

These public docs (served at `armoryintel.co/docs`) describe Armory Intel for a
law-enforcement audience under a CJIS-driven data-minimization posture. Hold the
following lines when writing or editing pages:

1. **No AI identification.** The AI-assisted identification feature is out of
   scope for now — do not document or mention it anywhere.
2. **Public, how-to content only.** Keep out of the public docs any sensitive
   operational/security detail, including:
   - Auth / MFA / passkey **reset and recovery** flows
   - Admin override / account-lockout runbooks
   - Audit-log internals or retention specifics
   - API keys / integration secrets
   - CJIS security-control specifics
   Describe features at a "how to use it" altitude and point users to in-app
   help for anything sensitive.
3. **Fake data only.** Every example, screenshot, name, badge number, and serial
   uses the fictional **Harbor City Police Department** dataset — never real
   customer or PII data.
4. **Match the app.** Use the real labels, statuses, and roles the app uses so
   the docs mirror what users actually see.
