import Producer from "./pubsubserver.js";

const producer = Producer.getInstance();

producer.produce("sendEmail", { "to": "admin@gmail.com" });



