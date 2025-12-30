# DoseSpot Integration Backend

This backend provides a secure API for integrating DoseSpot ePrescribing features into your EHR or any client-side application (such as a Next.js frontend). It is designed for easy setup and use by frontend developers.

## Features

- Provider authentication (JWT-based)
- Patient, provider, location, and medication management
- ePrescribing (free text supply prescription)
- Pharmacy lookup
- Refill request approval/denial
- Medication history
- Prescription management (get, set printed, etc.)

## Quick Start

### 1. Clone and Install

```sh
# Clone the repository
cd Does_Spot
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root (not in /src):

```
PORT=5000
DOSESPOT_BASE_URL=https://api.beta.ehr.software
DOSESPOT_CLIENT_ID=your_client_id
DOSESPOT_CLIENT_SECRET=your_client_secret
DOSESPOT_CLINIC_ID=your_clinic_id
JWT_SECRET=your_jwt_secret_here
```

### 3. Start the Server

```sh
npm start
# or
node src/server.js
```

**Important:** Always start the server from the project root (where .env is located).

## API Usage (Client/Frontend)

### Authentication

- **POST /api/auth/provider-login**
  - Body: `{ "username": "user", "password": "pass" }`
  - Returns: `{ jwt: "..." }`
- Use the returned JWT as `Authorization: Bearer <jwt>` for all protected endpoints.

### Example Endpoints

- **POST /api/patients/** — Add patient
- **POST /api/prescriptions/** — Create free text prescription
- **GET /api/prescriptions/patient/:patientId** — Get all prescriptions for a patient
- **GET /api/pharmacies/search?query=CVS&zip=12345** — Search pharmacies
- **POST /api/refills/:refillId/approve** — Approve refill
- **POST /api/refills/:refillId/deny** — Deny refill

See the Postman collection (`DoseSpot-API-Postman-Collection.json`) for ready-to-use API tests.

## Client/Frontend Integration

- Use fetch, axios, or any HTTP client to call these endpoints from your frontend.
- Always include the JWT in the `Authorization` header for protected routes.
- All endpoints return JSON.

## Troubleshooting

- If you see `JWT_SECRET: undefined`, make sure you are starting the server from the root and your .env is correct.
- 405 errors usually mean the endpoint or method is incorrect—double-check the DoseSpot API docs and your request.
- For DoseSpot sandbox, use valid test credentials.

## Support

If you need help with a specific endpoint or want to add more DoseSpot features, paste the API documentation section or describe your use case.

---

**This backend is for integration only. It does not provide a UI. Use your own frontend or the provided Postman collection for testing.**
