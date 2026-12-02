class Knuckle extends GameObjects{
    constructor(){
    super("Knuckle", ["Knuckle"], "toppings")
        this.addComponent(new Polygon(), {fillStyle:"saddlebrown", points:Assets.square})
        this.addComponent(new Polygon(), {fillStyle:"peru", points:[
            new Vector2(-10, -10),
            new Vector2(-9.5, 8),
            new Vector2(-6.5, 8),
            new Vector2(-5.5, -10),
        ]})
        // this.addComponent(new Polygon(), {fillStyle:"brown", points:Assets.square})

        this.transform.scale = new Vector2(4,3)


    }
}