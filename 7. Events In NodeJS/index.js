// Events are fired from one part of the code and can be handled in another part.
// This helps implement the Loose Coupling paradigm.

// 2 Main Things:
// 1. Event Handler ---> emitter.on("event_name", callback(data)=>{})
//    - Accepts event name and a callback function to handle the data passed.
// 2. Event Emitter ---> emitter.emit("event_name", data)
//    - Accepts event name and data to pass to the handler function.

// Importing "events" module is required to create an EventEmitter and set up handlers.

const EventEmitter = require("events");  // Import module
const emitter = new EventEmitter();      // Create EventEmitter object

// Register event handler
emitter.on("greet", (userInfo) => {
    console.log(`Hello ${userInfo.name} from ${userInfo.city}!!`);
});

// Function that emits event
const getGreeting = (userInfo) => {
    emitter.emit("greet", userInfo);
};

// Calling the function with data
getGreeting({
    name: "Dharmaj",
    age: 25,
    city: "Jaipur"
});
