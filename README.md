# DentalCare – Frontend Angular

## 1. Contexte métier
Interface web Angular du projet **DentalCare (Cabinet Dentiste)** consommant l'API REST Spring Boot du cabinet :
- Gestion des **Patients / Utilisateurs** (`User`)
- Gestion des **Rendez-vous** (`RendezVous`) : prise de RDV, confirmation/annulation, modification, détails, suppression
- Gestion des **Documents médicaux** (`DocumentMedical`) : upload et consultation
- Authentification (`Login` / `Signup`)

## 2. Structure du projet (`src/app/`)
- `components/` : `login`, `signup`, `rdv-list`, `rdv-card`, `rdv-form`, `rdv-details`, `patient-list`, `patient-card`, `patient-form`, `patient-details`, `document-list`
- `model/` : `user.ts`, `rendez-vous.ts`, `document.ts`
- `service/` : `auth.service.ts`, `user.service.ts`, `rendez-vous.service.ts`, `document.service.ts`, `http-error.util.ts`
- `pipe/` : `statut-badge.pipe.ts`
- `app.routes.ts` & `app.*`

## 3. Routes Angular
- `/login` : Connexion
- `/signup` : Inscription
- `/rdv` : Liste des rendez-vous
- `/rdv/add` : Ajouter un rendez-vous
- `/rdv/edit/:id` : Modifier un rendez-vous
- `/rdv/:id` : Détails d'un rendez-vous
- `/patients` : Liste des patients
- `/patients/add` : Ajouter un patient
- `/patients/edit/:cin` : Modifier un patient
- `/patients/:cin` : Détails d'un patient
- `/documents` : Documents médicaux

## 4. Configuration de connexion au backend
Les services utilisent `HttpClient` (configuré via `provideHttpClient()` dans `src/app/app.config.ts`) et pointent vers `http://localhost:8080/api/...` :
- `http://localhost:8080/api/auth`
- `http://localhost:8080/api/users`
- `http://localhost:8080/api/rdv`
- `http://localhost:8080/api/documents`

### Démarrage
```powershell
npm start
```
L'application est accessible sur `http://localhost:4200`.
