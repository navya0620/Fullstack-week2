# To-Do List REST API

REST API for managing tasks, built with Node.js, Express and MongoDB (Mongoose).

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and put in your MongoDB connection string
3. `npm run dev`

## Endpoints
| Method | URL | Description |
|--------|-----|-------------|
| POST | /api/tasks | Add a task |
| GET | /api/tasks | List tasks (optional `?completed=true`) |
| GET | /api/tasks/:id | Get one task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Example body (POST / PUT)
```json
{ "title": "Finish Week 2", "description": "Build the To-Do API", "completed": false }
```
## API Testing Screenshots

### 1. Create Task (POST)
![POST Create Task](screenshots/post-create.png)

### 2. Get All Tasks (GET)
![GET All Tasks](screenshots/get-tasks.png)

### 3. Update Task (PUT)
![PUT Update Task](screenshots/put-update.png)

### 4. Delete Task (DELETE)
![DELETE Task](screenshots/delete-task.png)

### 5. Verify Deletion (GET)
![Final GET Verification](screenshots/final-get.png)