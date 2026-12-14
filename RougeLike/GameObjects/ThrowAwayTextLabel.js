class ThrowAwayTextLabel extends GameObjects {
    constructor() {
        super("ThrowAwayTextLabel", ["ThrowAwayTextLabel"], "labels")
        this.addComponent(new MultiLineTextLabel(), { fillStyle: "black", font: "32px VT323", maxWidth: 400, text: "Click an item to remove one from your inventory (up to 3)." })
    }
}