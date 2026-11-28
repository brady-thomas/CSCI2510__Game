class Lanyard extends GameObjects{
    constructor(){
        super("Lanyard", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'goldenrod', points: Assets.square})
        this.addComponent(new Polygon(), {fillStyle: 'gold', points:[
            new Vector2(.8,.8),
            new Vector2(.8,-.8),
            new Vector2(-.8,-.8),
            new Vector2(-.8,.8),
        ]})

        this.addComponent(new Polygon(), {fillStyle:"goldenrod", points:[
            new Vector2(0,-1),
            new Vector2(1,-1.5),
            new Vector2(0,-2),
            new Vector2(-1,-1.5),
        ]})

        this.addComponent(new Polygon(), {fillStyle:"lemonchiffon", points:[
            new Vector2(0,-1.2),
            new Vector2(.8,-1.5),
            new Vector2(0,-1.8),
            new Vector2(-.8,-1.5),
        ]})



        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new LanyardController)
        this.transform.scale = new Vector2(10,15)
    }
}
