# Experiment 08: MongoDB CRUD Operations Using mongosh

## Aim
On `studentDB.students`, insert five student records, find students older than 20 using `$gt`, update a student's age using `$set`, and delete one student.

## Steps to Run
Run the commands in `crud-operations.js` inside `mongosh`.

## Result
Observed `mongosh` output on `studentDB.students`:

```text
--- insertMany (5 students) ---
{"acknowledged":true,"insertedIds":{"0":"6b30f839b13eda5063dfa655","1":"6b30f839b13eda5063dfa656","2":"6b30f839b13eda5063dfa657","3":"6b30f839b13eda5063dfa658","4":"6b30f839b13eda5063dfa659"}}

--- Students older than 20 ($gt: 20) ---
{"rollNo":"CSE103","name":"Kabir","age":22,"branch":"IT"}
{"rollNo":"CSE105","name":"Rohan","age":23,"branch":"IT"}

--- updateOne CSE102 age -> 22 ($set) ---
{"acknowledged":true,"insertedId":null,"matchedCount":1,"modifiedCount":1,"upsertedCount":0}
{"rollNo":"CSE102","name":"Diya","age":22,"branch":"CSE"}

--- deleteOne CSE101 ---
{"acknowledged":true,"deletedCount":1}

--- Remaining students ---
{"rollNo":"CSE001","name":"Aarav Sharma","age":20,"branch":"CSE"}
{"rollNo":"CSE102","name":"Diya","age":22,"branch":"CSE"}
{"rollNo":"CSE103","name":"Kabir","age":22,"branch":"IT"}
{"rollNo":"CSE104","name":"Meera","age":20,"branch":"ECE"}
{"rollNo":"CSE105","name":"Rohan","age":23,"branch":"IT"}
```

Screenshot saved to `output/Experiment-08.png`.
