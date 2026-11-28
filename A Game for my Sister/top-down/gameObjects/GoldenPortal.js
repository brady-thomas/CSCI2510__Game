class GoldenPortal extends GameObjects{
    constructor(){
        super("GoldenPortal", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'gold', points: Assets.square})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new GoldenPortalController)
        this.transform.scale = new Vector2(30,50)
    }
}
