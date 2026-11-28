class Level02ControllerGO extends GameObjects{
    constructor(){
        super("Level02ControllerGO", [], "default")
        //this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new Level02Controller)
        //this.transform.scale = new Vector2(1,1)
    }
}
