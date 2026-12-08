class MeatBall extends GameObjects{
    constructor(){
        super("MeatBall", ["MeatBall"], "toppings")

        

        this.addComponent(new Polygon(), {fillStyle:"darkred", points:[
            new Vector2(-15,-15),
            new Vector2(-15,15),
            new Vector2(15,15),
            new Vector2(15,-15),
        ]})


        

        this.addComponent(new Polygon(), {fillStyle:"brown", points:Assets.tomato})


        this.addComponent(new Polygon(), {fillStyle:"darkolivegreen", points:[
            new Vector2(-8, -11),
            new Vector2(-5, -11),
            new Vector2(-5, -6),
            new Vector2(-8, -6),
        ]})


        this.addComponent(new Polygon(), {fillStyle:"darkolivegreen", points:[
            new Vector2(0, 11),
            new Vector2(5, 11),
            new Vector2(5, 13),
            new Vector2(0, 13),
        ]})

        this.addComponent(new Polygon(), {fillStyle:"darkolivegreen", points:[
            new Vector2(10, 4),
            new Vector2(15, 4),
            new Vector2(15, 0),
            new Vector2(10, 0),
        ]})


        this.transform.scale = new Vector2(2,2)
    }

}