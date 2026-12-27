# Experiment 02: File Handling Using the Node.js fs Module

## Aim
Perform create, read, update, and delete (CRUD) operations on files using the promise-based Node.js `fs` module with `try/catch` error handling.

## Steps to Run
```bash
cd Experiment-02-File-Handling
node file-crud.js
```

## Result
Observed output from running `node file-crud.js` (Node.js `v24.14.0`):

```text
File created.
Original content:
FSD Workshop-I
Updated content:
FSD Workshop-I
Learning Node.js file system module.
File deleted.
```

The script created `notes.txt`, read its original content, appended a second line, read the updated content, and deleted the file with no errors.

Screenshot saved to `output/Experiment-02.png`.
