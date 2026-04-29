# Item Manager — MERN Lab Test Starter

A MERN stack Item Manager application with separate frontend and backend.

---

## Project Structure

```
item-manager/
├── backend/          ← Express + Mongoose API
└── frontend/         ← React + Vite frontend
```

---

## Local Setup

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):
```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
```

Run the backend:
```bash
npm start          # production
npm run dev        # development (uses nodemon)
```

Backend runs on: `http://localhost:5000`

---

### 2. Frontend

```bash
cd frontend
npm install
```

Create a `.env` file (copy from `.env.example`):
```
VITE_API_URL=http://localhost:5000
```

Run the frontend:
```bash
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint           | Description        |
|--------|--------------------|--------------------|
| GET    | /api/items         | Get all items      |
| GET    | /api/items/:id     | Get single item    |
| POST   | /api/items         | Create new item    |
| PUT    | /api/items/:id     | Update item        |
| DELETE | /api/items/:id     | Delete item        |

---

## Item Schema

```js
{
  name:         String  (required),
  category:     String  (required),
  price:        Number  (required),
  description:  String,
  serialNumber: String,
  imageUrl:     String,
}
```

---

## Deployment

### Backend → Render
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `node server.js`
- Environment Variables: `MONGO_URI`, `PORT`

### Frontend → Vercel
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables: `VITE_API_URL=https://your-render-backend.onrender.com`

---

## Adding a New Field (Lab Task)

1. Add the field to `backend/models/Item.js`
2. Add the input to `frontend/src/pages/AddItem.jsx` and `EditItem.jsx`
3. Display it in `frontend/src/pages/Home.jsx`
