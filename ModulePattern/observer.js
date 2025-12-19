//Pub/Sub
//Obsever fsign pattern

// Pub/Sub (Observer Design Pattern)

class Subscriber {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }

    notify(msg) {
        console.log(`Hey ${this.name}, ${msg}`);
    }
}

// Creating Subscribers
const sub1 = new Subscriber(1, "Rohit");
const sub2 = new Subscriber(2, "Mohit");

// Testing notify
sub1.notify("You have a new message!");
sub2.notify("A new video is uploaded!");
