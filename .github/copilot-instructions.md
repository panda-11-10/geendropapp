Project: GreenDrop — quick AI contributor guide

This project is a small full‑stack app for scanning and rewarding recycled bottles. Keep guidance short, actionable and codebase‑specific.

Key architecture (read before editing):
- Backend: Spring Boot app at `backend/` (main class: `com.greendrop.GreenDropApplication`). Controllers live in `backend/src/main/java/com/greendrop/controller`, services in `service`, models in `model`, and JPA repositories in `repository`.
- Frontend: React app at `web-client/` using Create React App. Entry: `web-client/src/index.js`. Firebase client config at `web-client/src/firebase/firebaseConfig.js`.
- Admin: Vaadin app under `vaadin-admin/` for admin views.

Discovery notes and coding rules for the agent:
- The backend uses an in‑memory H2 DB by default (`application.yml`) with `spring.jpa.hibernate.ddl-auto: create-drop`. Changes to entities will recreate the schema on start — tests and local runs rely on this behavior.
- Firebase integration is scaffolded but disabled: see `backend/src/main/java/com/greendrop/config/FirebaseConfig.java` (commented). Don’t add production Firebase secrets into source; use `src/main/resources/firebase-service-account.json` locally (already in repo target for tests).
- Authentication: simple form login + permissive `/api/auth/**` permit in `SecurityConfig`. `AuthService` currently uses email as UID and plain-text password checks — preserve this behavior if making small iterative changes unless migrating to real Firebase auth.
- Bottle classification is mocked in `BottleClassifier.classifyBottle(...)` and returns a string like `"small_plastic"`. The `ScanService` expects classification string and calls `scanRecord.setClassification(classification)`.

Backend coding patterns:
- Controllers return ResponseEntity and perform basic try/catch; follow the same small‑surface error handling pattern.
- Entities use Jakarta Persistence annotations and simple getters/setters. `User` uses email as a unique identifier. Keep mapping consistent with `UserRepository.findByEmail(...)` usages.
- Services are simple and synchronous; prefer adding small unit‑testable methods instead of large controllers changes.

Dev workflows (how maintainers run & debug locally):
- Run backend:
  - From `backend/`: `mvn spring-boot:run` (uses embedded H2, port 8080). The `DataInitializer` will seed test users `test@example.com/password123` and `admin@greendrop.com/admin123`.
- Run frontend:
  - From `web-client/`: `npm install` then `npm start` (CRA dev server on port 3000). The frontend expects API at `http://localhost:8080` (CORS allowed from `AuthController`).
- Quick local bootstrap (Linux/macOS script provided): `scripts/run-local.sh`. On Windows, run the two commands in separate PowerShell tabs: `cd backend; mvn spring-boot:run` and `cd web-client; npm start`.

Testing and safety:
- There are basic unit/integration tests under `backend/src/test`. Keep `spring.jpa.hibernate.ddl-auto: create-drop` in mind — tests expect ephemeral DB.
- Do not introduce long‑running background processes during CI. Keep changes testable with Maven (backend) or npm test (frontend).

Integration points and external deps to be careful about:
- Firebase: toggled off. If enabling, follow the commented template in `FirebaseConfig.java` and never commit service-account JSON to public repos. Use `application.yml` placeholders for project id and DB URL.
- Frontend Firebase SDK lives in `web-client` (`firebase` dependency in `package.json`). Frontend auth state is handled client‑side; backend currently does not validate Firebase tokens.

Small examples for common edits:
- Add a new API endpoint: add method in controller under `backend/.../controller`, delegate to service in `service`, and wire to repository if persistence required. Keep ResponseEntity-based responses and reuse existing DTO/entity classes where possible.
- Update classification behavior: edit `BottleClassifier.classifyBottle(...)` and ensure `ScanService.processScan(...)` continues to call `setClassification`. Classification string format: `{size}_{material}` (examples: `small_plastic`, `large_glass`).

Search references when unsure:
- Seed/test users: `backend/src/main/java/com/greendrop/config/DataInitializer.java`.
- Security rules: `backend/src/main/java/com/greendrop/config/SecurityConfig.java`.
- DB schema expectations and dev DB: `backend/src/main/resources/application.yml`.

When editing, prefer minimal, incremental changes. Add tests for any behavioral change (happy path + one edge case). If a change touches Firebase, document required manual setup steps in `docs/firebase-integration.md`.

If anything in these instructions is unclear or you need a deeper mapping (call graph, frequently modified files, or CI configuration), ask for a targeted follow‑up and I’ll expand this file.
