class Pickle extends GameObjects{
    constructor(){
        super("Pickle", ["Pickle"], "toppings")

        this.addComponent(new Polygon(), {fillStyle: "darkgreen", points: [
            new Vector2(-15,-15),
            new Vector2(-15,15),
            new Vector2(15,15),
            new Vector2(15,-15),
        ]})

        this.addComponent(new Polygon(), {fillStyle: "darkgreen", points:Assets.tomato})

        this.addComponent(new Polygon(), {fillStyle: "lightgreen", points:Assets.square})

        this.addComponent(new ToppingController())
        
        

        this.transform.scale = new Vector2(1.5,2)

    }
}

    
    
