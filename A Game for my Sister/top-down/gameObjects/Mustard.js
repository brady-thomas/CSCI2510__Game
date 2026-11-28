class Mustard extends GameObjects{
    constructor(){
        super("Mustard", ["item"], "default")
        this.addComponent(new Polygon(), {fillStyle: 'yellow', points:[
        new Vector2(-20,-20),
        new Vector2(-10,-20),
        new Vector2(-10,-30),
        new Vector2(10,-30),
        new Vector2(10,-20),
        new Vector2(20,-20),
        new Vector2(20,20),
        new Vector2(-20,20)
    ]})

        this.addComponent(new TextLabel(), {fillStyle:"black", text:"M", font:"20px Arial",textAlign:"center", textBaseline:"middle"})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new ItemController())
        this.transform.scale = new Vector2(1,1.5)
    }
}

