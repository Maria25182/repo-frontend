# repo-api-fastapi

Backend REST API con FastAPI para autenticación y gestión de usuarios, integrado con frontend web.

## Stack
- FastAPI 0.110
- SQLAlchemy 2.0 (ORM)
- SQLite (dev) / PostgreSQL (prod)
- Pydantic v2 (validación)
- JWT con python-jose
- Bcrypt para passwords
- Pytest + httpx (testing)
- Frontend (SPA) con gestor de paquetes npm

## Épicas Jira relacionadas
| Epic | Stories |
|------|---------|
| EPIC-4: API Backend | Config base, CRUD usuarios, Modelos |
| EPIC-1: Autenticación | Login API, Registro API, JWT |
| EPIC-6: Testing | Tests unitarios auth y users |

## Instalación backend
```bash
cp .env.example .env
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

## Ejecución backend (desarrollo)
```bash
uvicorn app.main:app --reload
```

API disponible en: `http://localhost:8000`  
Swagger UI: `http://localhost:8000/docs`

## Instalación frontend
> Ejecutar estos comandos dentro de la carpeta del frontend (por ejemplo `frontend/` o la que corresponda en tu proyecto).

```bash
cd frontend
npm install
```

## Ejecución frontend (desarrollo)
```bash
npm run dev
```

Normalmente quedará disponible en: `http://localhost:5173` (Vite) o el puerto configurado por tu proyecto.

## Build de frontend (producción)
```bash
npm run build
```

Para previsualizar el build localmente:
```bash
npm run preview
```

## Relación frontend ↔ backend (CORS y baseURL)

Para que el frontend pueda consumir la API sin errores del navegador:

1. **baseURL en frontend**  
   Configura la URL base del cliente HTTP (Axios/fetch) apuntando al backend, por ejemplo:
   - `http://localhost:8000`

   Usualmente se define por variable de entorno del frontend (ejemplo):
   - `VITE_API_URL=http://localhost:8000`

2. **CORS en backend**  
   El backend debe permitir el origen del frontend (por ejemplo `http://localhost:5173`) en la configuración de CORS (`allow_origins`).

3. **Ambos deben coincidir**  
   - Si frontend corre en `http://localhost:5173`, ese origen debe estar permitido en CORS.
   - Si backend corre en otro host/puerto, actualiza la `baseURL` en frontend.

## Levantar backend y frontend en paralelo

### Opción 1: dos terminales (recomendado)
**Terminal 1 (backend):**
```bash
source venv/bin/activate   # Windows: venv\Scripts\activate
uvicorn app.main:app --reload
```

**Terminal 2 (frontend):**
```bash
cd frontend
npm run dev
```

### Opción 2: scripts concurrentes
Si tu frontend o raíz del proyecto tiene configuración con `concurrently`, puedes definir un script para levantar ambos servicios juntos.

## Endpoints
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /auth/register | Registro de usuario |
| POST | /auth/login | Login → JWT |
| GET | /users/ | Listar usuarios |
| GET | /users/{id} | Obtener usuario |
| PUT | /users/{id} | Actualizar usuario |
| DELETE | /users/{id} | Eliminar usuario |
| GET | /health | Estado del servicio |
| GET | /docs | Swagger UI |

## Tests
```bash
pytest app/tests/ -v
```

## Estructura
```
app/
├── core/        # config.py, database.py, security.py
├── models/      # user.py (SQLAlchemy)
├── schemas/     # user.py, auth.py (Pydantic)
├── services/    # user_service.py
├── routers/     # auth.py, users.py
├── tests/       # test_auth.py, test_users.py
└── main.py
```