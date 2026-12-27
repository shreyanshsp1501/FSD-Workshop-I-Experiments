# Experiment 11: Dockerizing a Node.js and MongoDB Application (Value Added)

## Aim
Write a `Dockerfile` for the Experiment 9 Express + MongoDB Student API, build a Docker image, and run the container locally.

## Steps to Run
```bash
cd Experiment-11-Docker
npm install
docker build -t fsd-student-api .
docker run --name student-api -p 3000:3000 -e PORT=3000 -e MONGODB_URI="mongodb://host.docker.internal:27017/studentDB" fsd-student-api
```
*(Inside a container, `127.0.0.1` refers to the container itself. On Docker Desktop, use `host.docker.internal` to reach MongoDB on your host machine.)*

Check status and logs:
```bash
docker ps
docker logs student-api
docker stop student-api && docker rm student-api
```

## Result
Built and ran the Dockerized API successfully on Docker Engine `29.9.3`:

- **Image built:** `fsd-student-api:latest` (`228MB`, `node:20-alpine`, `npm ci --omit=dev`).
- **Container started:** `student-api` (`-p 3000:3000`, `MONGODB_URI=mongodb://host.docker.internal:27017/studentDB`).
- **`docker ps`:**
  ```text
  NAMES         IMAGE             STATUS         PORTS
  student-api   fsd-student-api   Up 5 seconds   0.0.0.0:3000->3000/tcp, [::]:3000->3000/tcp
  ```
- **`docker logs student-api`:**
  ```text
  > fsd-student-api-docker@1.0.0 start
  > node server.js

  MongoDB connected
  API running on port 3000
  ```
- **`GET http://localhost:3000/students` (`200 OK`):** Returned all 5 student records (`CSE001`, `CSE102`, `CSE103`, `CSE104`, `CSE105`) from host MongoDB via `host.docker.internal`.
- Stopped and removed container `student-api` after verification.

Screenshot saved to `output/Experiment-11.png`.
