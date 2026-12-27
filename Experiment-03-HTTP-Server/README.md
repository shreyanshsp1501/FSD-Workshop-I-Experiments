# Experiment 03: Creating a Basic HTTP Server Using Node.js

## Aim
Create a basic HTTP server using `http.createServer()` that responds with `Hello World`, status code `200`, and custom response headers.

## Steps to Run
```bash
cd Experiment-03-HTTP-Server
node server.js
```
Test `http://localhost:3000` with `curl` (e.g. `curl.exe -i http://localhost:3000`) or in a browser/API client to verify status `200 OK`, `Content-Type: text/plain; charset=utf-8`, and `X-Workshop: FSD-Workshop-I`.

## Result
Observed response from `curl.exe -i http://localhost:3000` while running `node server.js`:

```http
HTTP/1.1 200 OK
Content-Type: text/plain; charset=utf-8
X-Workshop: FSD-Workshop-I
Date: Sun, 27 Dec 2026 14:34:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Transfer-Encoding: chunked

Hello World
```

Verified status `200 OK`, `Content-Type: text/plain; charset=utf-8`, custom header `X-Workshop: FSD-Workshop-I`, and response body `Hello World`.

Screenshot saved to `output/Experiment-03.png`.
