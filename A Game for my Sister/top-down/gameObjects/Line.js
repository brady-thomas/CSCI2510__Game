class Line extends GameObjects{
    constructor(){
        super("Line", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'black', points: Assets.square})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new LineController)
        this.transform.scale = new Vector2(10000,3)
    }
}
