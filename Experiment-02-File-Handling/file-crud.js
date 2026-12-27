const fs = require('fs').promises;
const fileName = 'notes.txt';

async function performFileCRUD() {
  try {
    // CREATE
    await fs.writeFile(fileName, 'FSD Workshop-I\n', 'utf8');
    console.log('File created.');

    // READ (Original)
    const original = await fs.readFile(fileName, 'utf8');
    console.log('Original content:');
    console.log(original.trim());

    // UPDATE (Append)
    await fs.appendFile(fileName, 'Learning Node.js file system module.\n', 'utf8');

    // READ (Updated)
    const updated = await fs.readFile(fileName, 'utf8');
    console.log('Updated content:');
    console.log(updated.trim());

    // DELETE
    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (err) {
    console.error('File operation error:', err.message);
  }
}

performFileCRUD();
