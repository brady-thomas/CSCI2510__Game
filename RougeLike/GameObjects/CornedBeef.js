class CornedBeef extends GameObjects{
    constructor(){
        super("CornedBeef", ["CornedBeef"], "toppings")

        this.addComponent(new Polygon(), {fillStyle: "maroon", points:[
            new Vector2(-21,-26),
            new Vector2(-21,16),
            new Vector2(21,16),
            new Vector2(21,-26)
        ]})

        this.addComponent(new Polygon(), {fillStyle: "lightcoral", points:[
            new Vector2(-18,-23),
            new Vector2(-18,13),
            new Vector2(18,13),
            new Vector2(18,-23)
        ]})

        this.transform.scale = new Vector2(2.5,2)

        this.addComponent(new ToppingController())
    }
    
}