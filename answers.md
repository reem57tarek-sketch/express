***** Part1: Node Internals *****

1. What is the Node.js Event Loop?

The event loop in Node.js helps process tasks without interrupting the program. It waits for the task to finish and then executes it. This allows Node.js to handle many tasks simultaneously using a single thread.

2. What is Libuv and What Role Does It Play in Node.js?

Libuv is a library used by Node.js to handle tasks such as file operations and network requests. It helps Node.js run these tasks in the background without interrupting the main program.

3. How Does Node.js Handle Asynchronous Operations Under the Hood?

Node.js sends asynchronous tasks to the system while other code continues to run. When a task is complete, the result is sent back and handled by Node.js using an event loop.

4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js?

The call stack executes the code. The event queue stores tasks ready for execution. The event loop checks the call stack and moves tasks from the event queue to the call stack when it is empty.

5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?

The thread pool in Node.js is a collection of threads used to handle background tasks, such as file operations. The default size is 4 threads, but this can be changed using the environment variable `UV_THREADPOOL_SIZE`.

6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?

Node.js handles asynchronous code by starting the task and continuing to run other code without waiting. Synchronous code, on the other hand, requires Node.js to wait until the task is finished, which can slow down the program.