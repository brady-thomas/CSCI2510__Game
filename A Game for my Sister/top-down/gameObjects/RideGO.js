class RideGO extends GameObjects{
    constructor(){
        super("Ride", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'hotpink', points: Assets.square})
        //this.addComponent(new Collider())
        this.addComponent(new RigidBody(), {gravity:10})
        this.addComponent(new RideController)
        this.transform.scale = new Vector2(20,20)
    }
}
