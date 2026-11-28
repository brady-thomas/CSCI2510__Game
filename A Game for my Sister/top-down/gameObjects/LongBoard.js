class LongBoard extends GameObjects{
    constructor(){
        super("LongBoard", [], "default")
        
        this.addComponent(new Polygon(), {fillStyle:"wheat", points:[
            new Vector2(-50,10),
            new Vector2(-50,-10),
            new Vector2(50,-10),
            new Vector2(50,10),

        ]})
        this.addComponent(new Polygon(), {fillStyle:"black", points:[
            new Vector2(-50,15),
            new Vector2(-40,15),
            new Vector2(-40,5),
            new Vector2(-50,5),

        ]})
        this.addComponent(new Polygon(), {fillStyle:"black", points:[
            new Vector2(50,15),
            new Vector2(40,15),
            new Vector2(40,5),
            new Vector2(50,5),

        ]})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody(), {gravity:0})
        this.addComponent(new LongBoardController())
        //this.transform.scale = new Vector2(50,15)
    }
}
