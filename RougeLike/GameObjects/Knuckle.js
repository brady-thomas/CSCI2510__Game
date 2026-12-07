class Knuckle extends GameObjects{
    constructor(){
    super("Knuckle", ["Knuckle"], "toppings")
        this.addComponent(new Polygon(), {fillStyle:"peru", points:Assets.square})

        this.addComponent(new Polygon(), {fillStyle:"peru", points:[
            new Vector2(-9,10),
            new Vector2(-14,10),
            new Vector2(-14,0),
            new Vector2(-9,0),
            
        ]})


        this.addComponent(new Polygon(), {fillStyle:"sandybrown", points:[
            new Vector2(-9, -10),
            new Vector2(-9.5, 8),
            new Vector2(-5.5, 8),
            new Vector2(-4.5, -10),
        ]})
        this.addComponent(new Polygon(), {fillStyle:"sandybrown", points:[
            new Vector2(-4, -12),
            new Vector2(-4.5, 9),
            new Vector2(-1.5, 9.5),
            new Vector2(1.5, -14),
        ]})
        this.addComponent(new Polygon(), {fillStyle:"sandybrown", points:[
            new Vector2(1.5, -9),
            new Vector2(0, 10),
            new Vector2(4, 10.5),
            new Vector2(6, -10),
        ]})
        this.addComponent(new Polygon(), {fillStyle:"sandybrown", points:[
            new Vector2(6.5, -9),
            new Vector2(5, 7),
            new Vector2(9, 7),
            new Vector2(11, -8),
        ]})





        this.addComponent(new Polygon(), {fillStyle:"sienna", points:[
            new Vector2(-8,-9),
            new Vector2(-5.5,-9),
            new Vector2(-7,-8),
            
        ]})
        this.addComponent(new Polygon(), {fillStyle:"sienna", points:[
            new Vector2(-3,-11),
            new Vector2(.5,-11),
            new Vector2(-1.5,-10),
            
        ]})
        this.addComponent(new Polygon(), {fillStyle:"sienna", points:[
            new Vector2(1.5,-8),
            new Vector2(5,-8),
            new Vector2(3.5,-7),

        ]})
        this.addComponent(new Polygon(), {fillStyle:"sienna", points:[
            new Vector2(7.5,-7),
            new Vector2(10,-7),
            new Vector2(9,-6),
            
        ]})
        
        


        
        // this.addComponent(new Polygon(), {fillStyle:"brown", points:Assets.square})

        this.transform.scale = new Vector2(2.5,2)

        //yes
    }
}