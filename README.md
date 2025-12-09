# NRCVA Website (Next.js + Tailwind)

Ez a repo a NRCVA bemutató weboldal scaffoldja: Next.js + TailwindCSS (TypeScript).

Gyors indítás (lokálisan):
1. Telepítés: `npm install`
2. Fejlesztő szerver indítása: `npm run dev`
3. Megnyitás böngészőben: http://localhost:3000

Deploy:
- Ajánlott: Vercel (Github -> Import repo -> Deploy)
- Ha használod a kapcsolat űrlap emailing funkciót, állíts be környezeti változókat (pl. SENDGRID_API_KEY, FROM_EMAIL, TO_EMAIL) a Vercel dashboardon.

Következő lépések:
- Átnézni és testreszabni szövegeket, színeket és logót.
- Backend integrációk beállítása (SendGrid vagy más email szolgáltató).
