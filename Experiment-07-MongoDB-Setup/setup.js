// Run inside mongosh: load('setup.js') or paste commands interactively
use('studentDB');
db.createCollection('students');
db.students.insertOne({
  rollNo: 'CSE001',
  name: 'Aarav Sharma',
  age: 20,
  branch: 'CSE'
});
printjson(db.students.find().toArray());
