# Notes App Backend

Backend for a notes app with user accounts. Built with Node.js, Express, MongoDB, bcrypt and JWT.
Each user can only see and change their own notes.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGO_URI` and a long random `JWT_SECRET`
3. `npm run dev`

## Auth endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/auth/register | Create an account |
| POST | /api/auth/login | Returns a JWT token |
| GET | /api/auth/me | Current user (needs token) |

## Notes endpoints (all need `Authorization: Bearer <token>`)
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/notes | Create a note |
| GET | /api/notes | List my notes (optional `?search=word`) |
| GET | /api/notes/:id | Get one note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Example note body
```json
{ "title": "Week 2 plan", "content": "Finish the Notes API", "pinned": true }
```
## API Testing Screenshots

### 1. User Registration (POST)
![User Registration](screenshots/01-notes-register.png)

### 2. User Login (POST)
![User Login](screenshots/02-notes-login.png)

### 3. Create Note (POST)
![Create Note](screenshots/03-create-note.png)

### 4. Get All Notes (GET)
![Get All Notes](screenshots/04-get-all-notes.png)

### 5. Search Notes (GET)
![Search Notes](screenshots/05-search-notes.png)

### 6. Update Note (PUT)
![Update Note](screenshots/06-update-note.png)

### 7. Delete Note (DELETE)
![Delete Note](screenshots/07-delete-note.png)

### 8. Unauthorized Access Without Token (GET)
![Unauthorized Access](screenshots/08-unauthorized-access.png)

### 9. Create Private Note for User 1 (POST)
![Private Note](screenshots/09-private-note-user1.png)

### 10. Second User Registration (POST)
![Second User Registration](screenshots/10-register-second-user.png)

### 11. Second User Cannot View User 1 Notes (GET)
![Second User Empty Notes](screenshots/11-second-user-empty-notes.png)

### 12. Second User Cannot Update User 1 Note (PUT)
![User Privacy Test](screenshots/12-user-privacy-test.png)

## Features Implemented

- User registration and login
- Password hashing using bcryptjs
- JWT token generation and authentication
- Protected notes routes
- Create, read, update and delete notes
- Search notes by title and content
- Pinned notes displayed first
- User-specific notes access
- Unauthorized access prevention
- User privacy and ownership validation