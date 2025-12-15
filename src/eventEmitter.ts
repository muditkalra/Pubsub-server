import EventEmitter from "events";

const eventEmitter = new EventEmitter();

eventEmitter.on("message", (data) => {
    const str = JSON.parse(data);
    console.log(`data:`, str);
});

eventEmitter.emit("message", JSON.stringify({ message: "Hello world" }));