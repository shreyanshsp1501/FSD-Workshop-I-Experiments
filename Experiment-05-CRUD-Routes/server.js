const http = require('http');

let students = [
  { id: 1, name: 'Aarav', age: 20 }
];

const sendJSON = (res, statusCode, payload) => {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload));
};

const readBody = (req) => new Promise((resolve, reject) => {
  let body = '';
  req.on('data', (chunk) => { body += chunk; });
  req.on('end', () => {
    try {
      resolve(body ? JSON.parse(body) : {});
    } catch {
      reject(new Error('Invalid JSON'));
    }
  });
});

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method === 'GET' && url === '/students') {
    return sendJSON(res, 200, students);
  }

  if (method === 'POST' && url === '/students') {
    try {
      const data = await readBody(req);
      if (!data.name || typeof data.name !== 'string' || typeof data.age !== 'number' || Number.isNaN(data.age)) {
        return sendJSON(res, 400, { error: 'Valid name (string) and numeric age are required' });
      }
      const newStudent = { id: Date.now(), name: data.name.trim(), age: data.age };
      students.push(newStudent);
      return sendJSON(res, 201, newStudent);
    } catch (err) {
      return sendJSON(res, 400, { error: err.message });
    }
  }

  const match = url.match(/^\/students\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = students.findIndex((s) => s.id === id);

    if (method === 'PUT') {
      if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });
      try {
        const data = await readBody(req);
        if (data.name !== undefined && (typeof data.name !== 'string' || !data.name.trim())) {
          return sendJSON(res, 400, { error: 'name must be a non-empty string' });
        }
        if (data.age !== undefined && (typeof data.age !== 'number' || Number.isNaN(data.age))) {
          return sendJSON(res, 400, { error: 'age must be a valid number' });
        }
        if (data.name === undefined && data.age === undefined) {
          return sendJSON(res, 400, { error: 'Provide name and/or age to update' });
        }
        students[index] = {
          ...students[index],
          ...(data.name !== undefined && { name: data.name.trim() }),
          ...(data.age !== undefined && { age: data.age })
        };
        return sendJSON(res, 200, students[index]);
      } catch (err) {
        return sendJSON(res, 400, { error: err.message });
      }
    }

    if (method === 'DELETE') {
      if (index === -1) return sendJSON(res, 404, { error: 'Student not found' });
      students.splice(index, 1);
      return sendJSON(res, 200, { message: 'Student deleted' });
    }
  }

  return sendJSON(res, 404, { error: 'Route not found' });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`CRUD routing server running at http://localhost:${PORT}`);
});
