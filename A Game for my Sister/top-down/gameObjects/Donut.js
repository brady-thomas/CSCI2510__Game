class Donut extends GameObjects{
    constructor(){
        super("Donut", ["item"], "default")
        this.addComponent(new Polygon(), {fillStyle: "brown", points: [
            new Vector2(1.1,1.1),
            new Vector2(1.1,-1.1),
            new Vector2(-1.1,-1.1),
            new Vector2(-1.1,1.1),

        ]})
        this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.square})

        this.addComponent(new Polygon(), {fillStyle: "brown", points: [
            new Vector2(.5,.5),
            new Vector2(.5,-.5),
            new Vector2(-.5,-.5),
            new Vector2(-.5,.5),

        ]})
        this.addComponent(new Polygon(), {fillStyle: "lemmonchiffon", points: [
            new Vector2(.25,.25),
            new Vector2(.25,-.25),
            new Vector2(-.25,-.25),
            new Vector2(-.25,.25),

        ]})


        
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new ItemController())
        this.transform.scale = new Vector2(20,20)
    }
}
