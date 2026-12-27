// Run inside mongosh: load('crud-operations.js') or paste interactively
use('studentDB');

db.students.insertMany([
  { rollNo: 'CSE101', name: 'Aarav', age: 19, branch: 'CSE' },
  { rollNo: 'CSE102', name: 'Diya', age: 20, branch: 'CSE' },
  { rollNo: 'CSE103', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: 'CSE104', name: 'Meera', age: 20, branch: 'ECE' },
  { rollNo: 'CSE105', name: 'Rohan', age: 23, branch: 'IT' }
]);

print('All students:');
printjson(db.students.find().toArray());

print('Students older than 20:');
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

db.students.updateOne({ rollNo: 'CSE102' }, { $set: { age: 22 } });
print('Updated student CSE102:');
printjson(db.students.findOne({ rollNo: 'CSE102' }));

db.students.deleteOne({ rollNo: 'CSE101' });
print('Remaining students after deleteOne:');
printjson(db.students.find().toArray());
