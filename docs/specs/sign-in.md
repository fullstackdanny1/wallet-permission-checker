# Sign in (demo)

Status: draft · Owner: <your name>

Screen 9, route `/sign-in`, built early as a demo. Decision: docs/decisions.md, 2026-12-17.

## Goal

A visitor signs in as the sample member or the sample admin, and sees only the screens of that role.

## Out of scope

- Checking the password, storing it or sending it anywhere. There is no server.
- Sign-up, password reset and staying signed in after a reload (Status 4).
- Real protection: hiding a screen in the browser protects nothing.

## Behavior

- [ ] Signed out, the header shows only "Verifică" and "Conectare".
- [ ] The page warns: "Demo: parola nu e verificată și nu pleacă din browser. Nu folosi o parolă reală."
- [ ] Buttons fill the sample emails `ana@demo.example` (member) and `admin@demo.example` (admin).
- [ ] An email that is not a sample account shows "Contul nu există în datele de exemplu." An empty password shows "Scrie parola." The password field empties after every attempt.
- [ ] The member lands on "Rapoartele mele"; the admin lands on "Evaluare" and also sees "Rapoartele mele".
- [ ] Opening `/#/reports` or `/#/review` without the role leads to this page, and back to that screen after signing in.
- [ ] The header shows the name and "Ieșire"; "Ieșire" goes to "Verifică" and hides the role's links.
- [ ] A reload signs out.

## Done when

- [ ] every behavior line has been checked
