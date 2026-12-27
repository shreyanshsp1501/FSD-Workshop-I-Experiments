# Experiment 09: Developing a REST API Using Express and MongoDB

## Aim
Create a REST API using Express and MongoDB (Mongoose) with `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`.

## Steps to Run
```bash
cd Experiment-09-REST-API
npm install
cp .env.example .env
node server.js
```

## Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Create a student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Result
Observed REST API responses using `curl.exe -i` against local MongoDB (`mongodb://127.0.0.1:27017/studentDB`) on port `3000`:

1. **`POST /students`** (`201 Created`) — `output/Experiment-09-POST.png`:
   ```json
   {"rollNo":"ECE099","name":"Ananya Verma","age":20,"branch":"ECE","_id":"6b30f87fc67df6c089317c07","createdAt":"2026-12-27T11:37:35.364Z","updatedAt":"2026-12-27T11:37:35.364Z","__v":0}
   ```
2. **`GET /students`** (`200 OK`) — `output/Experiment-09-GET.png`:
   Returned 6 student documents from `studentDB.students` (including the newly created `ECE099` record).
3. **`PUT /students/6b30f87fc67df6c089317c07`** (`200 OK`) — `output/Experiment-09-PUT.png`:
   ```json
   {"_id":"6b30f87fc67df6c089317c07","rollNo":"ECE099","name":"Ananya Verma","age":21,"branch":"ECE","createdAt":"2026-12-27T11:37:35.364Z","updatedAt":"2026-12-27T11:37:39.582Z","__v":0}
   ```
4. **`DELETE /students/6b30f87fc67df6c089317c07`** (`200 OK`) — `output/Experiment-09-DELETE.png`:
   ```json
   {"message":"Student deleted"}
   ```

`.env` was created locally from `.env.example` and excluded from Git via `.gitignore`.
