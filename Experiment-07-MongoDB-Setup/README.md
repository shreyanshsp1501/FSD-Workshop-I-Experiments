# Experiment 07: MongoDB Database and Collection Setup

## Aim
Install or access MongoDB locally or via Atlas and create a database named `studentDB` with a collection named `students`.

## Steps to Run
Open `mongosh` and execute:
```javascript
use studentDB
db.createCollection("students")
db.students.insertOne({ rollNo: "CSE001", name: "Aarav Sharma", age: 20, branch: "CSE" })
db.students.find()
show dbs
show collections
```

## Result
Observed `mongosh` output on local MongoDB (`mongodb://127.0.0.1:27017`):

```text
test> switched to db studentDB
studentDB> { ok: 1 }
studentDB> {
  acknowledged: true,
  insertedId: ObjectId('6b30f7b273a1801f52b6b15f')
}
studentDB> [
  {
    _id: ObjectId('6b30f7b273a1801f52b6b15f'),
    rollNo: 'CSE001',
    name: 'Aarav Sharma',
    age: 20,
    branch: 'CSE'
  }
]
studentDB> admin        40.00 KiB
collage      68.00 KiB
college      64.00 KiB
config       72.00 KiB
eventsDB     40.00 KiB
local        92.00 KiB
pocketdash  132.00 KiB
studentDB     8.00 KiB
students      8.00 KiB
studentDB> students
```

Database `studentDB` and collection `students` were created successfully with one inserted document. Screenshot saved to `output/Experiment-07.png`.
