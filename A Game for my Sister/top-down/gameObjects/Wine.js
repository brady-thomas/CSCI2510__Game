class Wine extends GameObjects{
    constructor(){
        super("Wine", ["item"], "default")
        this.addComponent(new Polygon(), {fillStyle: '#620000', points: Assets.square})
        this.addComponent(new Polygon(), {fillStyle: '#620000', points: [
            new Vector2(-.3,-1),
            new Vector2(.3,-1),
            new Vector2(.3,-2),
            new Vector2(-.3,-2),
        ]})


        this.addComponent(new Polygon(), {fillStyle:"white", points:[
            new Vector2(-.8,.5),
            new Vector2(-.8,-.5),
            new Vector2(.8,-.5),
            new Vector2(.8,.5),
        ]})
        
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new ItemController())
        this.transform.scale = new Vector2(15,30)
    }
}
