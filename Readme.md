# Mini Image Gallery — Full-Stack Application

A simple full-stack application where users can upload images, view them in a gallery, and delete them.
This project uses Node.js (Express) for the backend and React (Vite) for the frontend.

Images are stored in-memory for the purpose of this assignment.

# Features
- Upload exactly one image at a time
- Allowed types: JPEG, PNG
- Max size: 3MB
- Upload progress bar
- Images displayed instantly in a responsive gallery
- Delete any image
- Backend storage in server memory (Map)
- Backend unit tests (Jest + Supertest)

# Project Setup
## Repo setup
**Clone the repository**
```
git clone https://github.com/Irshad-Ahmaed/Image-Gallary.git
cd Image-Gallary
```

## Backend Setup
**1.Install Dependencies**
```
cd server
npm install
```

**2. Start backend**
```
npm run dev
```

**Server runs at:**
```
http://localhost:5000
```

**3. Run API Tests**
```
npm test
```

## Frontend Setup:
**1. Install Dependencies**
```
cd client
npm install
```

**2.Start Frontend**
```
npm run dev
```

**Frontend runs at:**
```
http://localhost:5173
```

## API Endpoints
Health
- GET /health

Upload a single image
- POST /images/upload

Get list of all images (metadata)
- GET /images

Get raw image binary
- GET /images/:id

Delete an image
- DELETE /images/:id