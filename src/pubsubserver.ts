type callback = (data: any) => void

class PubSubServer {
    private static instance: PubSubServer | null = null;
    private topics: Map<string, callback[]>;

    constructor() {
        this.topics = new Map();
    }

    static getInstance() {
        if (!PubSubServer.instance) {
            PubSubServer.instance = new PubSubServer();
        }
        return PubSubServer.instance;
    }

    produce(topic: string, data: any) {
        if (!this.topics.has(topic)) {
            this.topics.set(topic, []);
        }
        console.log("Produced in:", topic, data);
        this.topics.get(topic)?.map((cb) => cb(data));
    }

    consume(topic: string, cb: (data: any) => void) {
        if (!this.topics.has(topic)) {
            this.topics.set(topic, []);
        }

        this.topics.get(topic)?.push(cb);
        console.log("Subscribed to:", topic);
    }
}


export default PubSubServer;