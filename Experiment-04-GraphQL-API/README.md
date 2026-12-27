# Experiment 04: Building a Basic GraphQL API

## Aim
Set up a basic GraphQL API using `graphql` (`^15.8.0`) and `express-graphql` with Express integration.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` and run:
```graphql
query {
  students { id name age branch }
}
```
or:
```graphql
query {
  student(id: "1") { name branch }
}
```

## Result
Observed GraphiQL JSON response at `http://localhost:4000/graphql` for `query { students { id name age branch } }`:

```json
{
  "data": {
    "students": [
      {
        "id": "1",
        "name": "Aarav",
        "age": 20,
        "branch": "CSE"
      },
      {
        "id": "2",
        "name": "Diya",
        "age": 21,
        "branch": "IT"
      }
    ]
  }
}
```

Screenshot saved to `output/Experiment-04.png`.
