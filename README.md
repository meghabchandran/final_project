# final_project


# IntelliTraffic AI: Smart Traffic Management and Emergency Response System

A web platform that combines AI-driven traffic analysis with real-time emergency coordination between the traffic authority, citizens, ambulances and hospitals.

## Features

- **Traffic authority dashboard:** congestion levels, short-term predictions, road events, CCTV video analysis (CNN-BiLSTM) and structured-data prediction (TCN), broadcast alerts.
- **Emergency response:** citizens report accidents, ambulances commit to cases, hospitals accept or decline, and are ranked by ETA, speciality and reviews.
- **Live notifications** over WebSocket for every role.
- **Role-based access:** Traffic Admin, Traffic Staff, Citizen, Ambulance, Hospital.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React (Vite), React Router, Axios, Recharts, Leaflet |
| Backend | Django, Django REST Framework, SimpleJWT (cookie auth), Django Channels, Daphne |
| Database | PostgreSQL on Supabase (PostGIS enabled), Supabase Storage for videos |
| Real-time and queue | Redis (Channels layer and Celery broker) |
| Background jobs | Celery |
| Sensor simulation | MQTT (Mosquitto, paho-mqtt) |
| ML | PyTorch, OpenCV, YOLO, Pandas, NumPy |
| DevOps | Docker, Docker Compose |

## Project structure

```
final_project/
├── frontend/        React app
├── backend/
│   ├── config/      Django settings, ASGI, Celery
│   ├── apps/        accounts, incidents, hospitals, traffic, notifications, ml
│   ├── common/      storage, geo, logger helpers
│   └── simulators/  MQTT publisher and subscriber
├── data/            datasets (not committed)
├── notebooks/       model experiments
├── mosquitto/       MQTT broker config
├── docs/            diagrams and report
└── docker-compose.yml
```

## Prerequisites

- Python 3.13 and Node.js (LTS)
- Docker Desktop (running, with WSL2 on Windows)
- Git
- Access to the team's Supabase project (credentials shared privately)

## Setup

### 1. Clone and branch

```bash
git clone https://github.com/meghabchandran/final_project.git
cd final_project
git checkout dev
```

Work on your own branch created from `dev`. Never commit directly to `main` or `dev`.

### 2. Environment file

Copy `.env.example` to `.env` in the repo root and fill in the values (the team shares them privately). Never commit `.env`.

| Variable | Meaning |
|---|---|
| `DJANGO_SECRET_KEY` | Generate your own: `python -c "import secrets; print(secrets.token_urlsafe(50))"` |
| `SUPABASE_DB_URL` | Postgres connection string |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_KEY` | Supabase public key |
| `SUPABASE_SECRET_KEY` | Supabase server-side key (never expose) |
| `REDIS_URL` | `redis://127.0.0.1:6379` for local runs |
| `MQTT_HOST` | `127.0.0.1` for local runs |

### 3. Start Redis and Mosquitto

```bash
docker compose up -d redis mosquitto
docker compose ps
```

### 4. Backend

Windows PowerShell:

```powershell
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API runs at `http://localhost:8000`.

### 5. Celery worker (separate terminal, venv active)

```powershell
cd backend
celery -A config worker --loglevel=info --pool=solo
```

`--pool=solo` is required on Windows.

### 6. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### 7. MQTT simulator (optional)

```powershell
cd backend
python simulators\mqtt_subscriber.py
python simulators\mqtt_publisher.py
```

Run each in its own terminal.

## Run everything with Docker

```bash
docker compose up --build
```

Starts the backend, Celery worker, Redis and Mosquitto. The database is hosted on Supabase, so there is no local Postgres service.

## Key endpoints

| Endpoint | Purpose |
|---|---|
| `GET /api/accounts/csrf/` | Get the CSRF token (call first) |
| `POST /api/accounts/login/` | Log in (sets cookies) |
| `GET /api/accounts/me/` | Current user |
| `GET /api/notifications/` | Latest notifications (`?unread=true`) |
| `POST /api/notifications/<id>/read/` | Mark one as read |
| `POST /api/notifications/read-all/` | Mark all as read |
| `ws://localhost:8000/ws/notifications/` | Live notifications (cookie auth) |

POST requests need the `X-CSRFToken` header, and Axios needs `withCredentials: true`.

Live message format:

```json
{"event_type": "incident_new", "message": "New accident reported",
 "data": {"incident_id": 12}, "timestamp": "2026-12-26T10:30:00+00:00"}
```

## Team workflow

1. `git checkout dev` and `git pull`
2. `git checkout -b feature/<task>`
3. Commit, push, open a Pull Request into `dev`, get one review.
4. After every pull: `pip install -r backend/requirements.txt` and `python manage.py migrate`.
5. Never edit a migration that has been applied. Create a new one.
6. Never commit `.env`, model weights (`.pt`), or large videos.

## Roles and ownership

| Member | Area |
|---|---|
| M1 | Accounts, incidents, hospitals, routing |
| M2 | Notifications and real-time, Supabase, Docker, Celery, MQTT, deployment |
| M3 | ML models, traffic backend, authority features |
| M4 | Frontend |

## Troubleshooting

| Problem | Fix |
|---|---|
| `docker` cannot connect to the engine | Open Docker Desktop, wait for Engine running |
| WebSocket closes with 1011 | Redis not running, or wrong `redis` package version; run `pip install -r requirements.txt` |
| `KeyError` for an env variable | Missing name in `.env`; compare with `.env.example` |
| Login returns 403 CSRF | Call `/api/accounts/csrf/` first and send `X-CSRFToken` |
| `column ... does not exist` | Run `python manage.py migrate` |