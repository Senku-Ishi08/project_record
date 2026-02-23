# CHECKPOINT 2: SYSTEM SECURITY CHECKLIST
ITE 370 – IAS 2 Dr. Engelbert Q. Cruz
# CHECKPOINT 2: SYSTEM SECURITY CHECKLIST

ITE 370 – IAS 2 Dr. Engelbert Q. Cruz

Category 1: Authentication
- [ ] Strong password hashing (bcrypt/Argon2)
- [ ] Secure sessions with expiry
- [ ] Generic login errors
- [ ] Rate limiting for logins
- [ ] MFA available or enforced
- [ ] Validated tokens (JWT)
- [ ] Strong password policy
- [ ] Logout invalidates session
- [ ] OAuth/SSO or advanced auth (bonus)
Category 1: Authentication
- [x] Strong password hashing (bcrypt/Argon2)  
	- Evidence: `bcryptjs` used in `backend/models/UserModel.js` and hashing in controllers.
- [x] Secure sessions with expiry  
	- Evidence: JWTs issued with `expiresIn: '1h'` in `backend/controllers/userController.js` (token-based expiry).
- [x] Generic login errors  
	- Evidence: `Invalid email or password` response used to avoid detailed error messages.
- [x] Rate limiting for logins  
	- Evidence: server-side lockout implemented (`loginAttempts` + `isLocked` in `userController`).
- [ ] MFA available or enforced
- [x] Validated tokens (JWT)  
	- Evidence: `jsonwebtoken` usage and `JWT_SECRET` in environment.
- [ ] Strong password policy  
	- Note: frontend enforces a minimum length (Signup.jsx) but server-side enforcement is not present.
- [ ] Logout invalidates session  
	- Note: client-side logout exists (token removal); no server-side token revocation found.
- [ ] OAuth/SSO or advanced auth (bonus)

Category 2: Input Validation
- [ ] All inputs validated server-side
- [ ] Parameterized SQL queries
- [ ] XSS protection (context-aware escaping)
- [ ] File upload validation (type + size)
- [ ] API schema validation
- [ ] NoSQL injection protection
- [ ] CSRF tokens enabled
Category 2: Input Validation
- [ ] All inputs validated server-side  
	- Note: some presence checks exist (e.g., required fields in signup/login), but no centralized schema validation library detected.
- [ ] Parameterized SQL queries
	- N/A (project uses MongoDB / Mongoose)
- [ ] XSS protection (context-aware escaping)
- [x] File upload validation (type + size)  
	- Evidence: `multer` `fileFilter` and `limits.fileSize` configured in `backend/server.js`.
- [ ] API schema validation
- [ ] NoSQL injection protection
- [ ] CSRF tokens enabled

Category 3: Database Security
- [ ] Secure credential storage (.env/vault)
- [ ] Role-based access control
- [ ] Database encryption at rest
- [ ] Encrypted backups
- [ ] Audit logging enabled
- [ ] TLS database connections
- [ ] Database hardening
Category 3: Database Security
- [x] Secure credential storage (.env/vault)
	- Evidence: `.env` used and `.gitignore` excludes it.
- [ ] Role-based access control
	- Note: `role` exists on the user model and is included in JWTs, but no route-level RBAC middleware was found.

ITE 370 – IAS 2 Dr. Engelbert Q. Cruz
- [ ] Database encryption at rest
- [ ] Encrypted backups
- [ ] Audit logging enabled
- [ ] TLS database connections
- [ ] Database hardening

Category 4: Threat Modeling
- [ ] Data Flow Diagram created
- [ ] STRIDE threats identified
- [ ] OWASP Top 10 mapped
- [ ] Mitigation plan with priorities
- [ ] Risk assessment done
- [ ] Model updated regularly
- [ ] Well-documented
Category 4: Threat Modeling
- [ ] Data Flow Diagram created
- [ ] STRIDE threats identified
- [ ] OWASP Top 10 mapped
- [ ] Mitigation plan with priorities
- [ ] Risk assessment done
- [ ] Model updated regularly
- [ ] Well-documented

Category 5: Documentation
- [ ] Complete README
- [ ] Security documentation
- [ ] API documentation
- [ ] Deployment guide
- [ ] Troubleshooting section
- [ ] Maintenance notes
- [ ] Organized & accessible docs
Category 5: Documentation
- [x] Complete README  
	- Evidence: `README.md` includes environment variables and setup instructions.
- [ ] Security documentation
- [ ] API documentation
- [x] Deployment guide  
	- Evidence: deployment / start instructions present in `README.md`.
- [x] Troubleshooting section  
	- Evidence: troubleshooting notes present in `README.md`.
- [ ] Maintenance notes
- [ ] Organized & accessible docs

Last scanned: 2026-02-19 — re-scan completed; checklist updated with evidentiary notes.
