# Experiment 05: Implementing GET, POST, PUT and DELETE Routes in Node.js

## Aim
Create in-memory CRUD routes for `GET`, `POST`, `PUT`, and `DELETE` requests using the built-in Node.js `http` module.

## Steps to Run
```bash
cd Experiment-05-CRUD-Routes
node server.js
```
Test with `curl` (or an equivalent API client):
- `GET http://localhost:3000/students`
- `POST http://localhost:3000/students` with JSON `{"name":"Diya","age":21}`
- `PUT http://localhost:3000/students/{id}` with JSON `{"name":"Diya Sharma","age":22}`
- `DELETE http://localhost:3000/students/{id}`

## Result
Observed HTTP responses using `curl.exe -i` against `http://localhost:3000/students`:

1. **`GET /students`** (`200 OK`) — `output/Experiment-05-GET.png`:
   ```json
   [{"id":1,"name":"Aarav","age":20}]
   ```
2. **`POST /students`** (`201 Created`) — `output/Experiment-05-POST.png`:
   ```json
   {"id":1798370955805,"name":"Diya","age":21}
   ```
3. **`PUT /students/1798370955805`** — `output/Experiment-05-PUT.png`:
   - Valid payload `{"name":"Diya Sharma","age":22}` (`200 OK`):
     ```json
     {"id":1798370955805,"name":"Diya Sharma","age":22}
     ```
   - Invalid payload `{"age":"twenty"}` (`400 Bad Request`):
     ```json
     {"error":"age must be a valid number"}
     ```
4. **`DELETE /students/1798370955805`** (`200 OK`) — `output/Experiment-05-DELETE.png`:
   ```json
   {"message":"Student deleted"}
   ```
