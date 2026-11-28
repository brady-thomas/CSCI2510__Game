class Ham extends GameObjects{
    constructor(){
        super("Ham", ["item"], "default")

        this.addComponent(new Polygon(), {fillStyle: "hotpink", points:[
            new Vector2(-21,-26),
            new Vector2(-21,16),
            new Vector2(21,16),
            new Vector2(21,-26)



        ]})
        
        this.addComponent(new Polygon(), {fillStyle: "mistyrose", points:[
        new Vector2(-20,-5),
        new Vector2(-20,15),
        new Vector2(0,15),
        new Vector2(0,-25),
        new Vector2(20,-25),
        new Vector2(20,-5),
        new Vector2(0,-5),
        



        ]})


        


        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new ItemController())
        this.transform.scale = new Vector2(1,1)
    }
}
