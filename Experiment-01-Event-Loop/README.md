# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` that triggers `greet` and `exit` events, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```

## Result
Observed output from running `node event-demo.js` (Node.js `v24.14.0`):

```text
Hello, Shreyansh!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

The custom `EventEmitter` fired both `greet` and `exit` events, the DOM-like `button` emitter invoked both `click` listeners in registration order, synchronous logs ran first, `process.nextTick` ran before the macrotask callbacks, and `setTimeout(..., 0)` executed before `setImmediate` in the captured run (from the main module, the order between `setTimeout(..., 0)` and `setImmediate` is non-deterministic in Node.js—in an earlier run `setImmediate` printed before `setTimeout`).

Screenshot saved to `output/Experiment-01.png`.
