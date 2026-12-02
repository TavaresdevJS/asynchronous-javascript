# FreecodeCamp Asynchronous Javascript

## Understanding asynchronous programming

### Synchronous Programming

The first line will be executed, then the second line, and so in the order that you write them. It is predictable.

### Threads and the Event Loop

A threat is a unit of executuion within the process. In synchronous programming the threads will execute in a sequence and if a thread is blocked, the entire process is blocked until the thread is completed.
Javascript is single-threaded and uses an event loop to handle asynchronous operations. With this the program can continue to execute other tasks while its waiting for asynchronous operations.

### The promise object

A promise is an object that represents the eventual completion (or failure) of an asynchronous process and its value.
The value of a promise is now known when the promise is created. It's only known when the asynchronous process is completed.
The promise is a way to keep the user interface active while asyncrhonous process is running on the background, when the process is completed, the promise will contain the data that was sent back by the API, so the application can handle it or render it appropriately when it's available.

```JavaScript
const aPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Operation successful!");
  }, 1000);
});
```

We create a promise that simulates an asynchronous operation using setTimeout. After one second the promise is resolved with the message "Operation successful!"

## How does the Async Attribute work inside script elements, and how does it differ from the defer attribute?

async and defer can be very useful on loading a html page, since regular html with a script tag needs to stop the parsing to download the script and execute it and async and defer will provide a way to load scripts more efficiently.

### async

```html
<script src="example.js" async></script>
```

With async in the script tag the browser will keep parsing while the script is being downloaded. The browswer will pause the HMTL parsing though once the script is fully downloaded to execute the script, and then resume parsing the HTML.

**Important!**

Async scripts are executed as soon as they're downloaded, which means they might not run in the correct order which we desire. This is where defer attribute will be for.

### defer

```html
<script src="example.js" defer></script>
```

For the defer attribute the order of executtion matters, they are executed in the order that they appear in the HTML, they will wait until HTML parsing is complete and then download the script.

## What is the fetch API, and what are the common types of resources that are fetched from the network?

The fetch API allows web apps to make network requests, typically to retrieve or send data to the server. This API provides a fetch() method that you can use to make these requests.

```Javascript
fetch('https://api.example.com/data')
```

By default the Fetch API uses the GET method. The API will send data mostly in JSON format and you can use json methods to read it and parse it.

## How does the fetch API work with common HTTP methods ad res.json()?

### GET

This is a method used to retrieve data from a server. When you use fetch() without specifying a method, it defaults to GET.

```Javascript
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
```

`response.json()` works similarly to `JSON.parse()`: it parses the JSON body
into a JavaScript value. The difference is that it's **async**: it returns a
**promise**, because the body may still be downloading. That's why we need a
second `.then()` to get the actual `data`.

### POST

The **POST** method is used to send data to a server to create a resource.

### PUT

The **PUT** method is used to update existing resources of a server.

### DELETE

The DELETE method is used to delete a resource from the sever.
