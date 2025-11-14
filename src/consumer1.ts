import Consumer from "./pubsubserver.js";

const consumer = Consumer.getInstance();

consumer.consume("sendEmail", (data) => {
    console.log("data received:", data);
});
