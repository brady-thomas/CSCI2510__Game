class YAYGO extends GameObjects{
    constructor(){
        super("YAYGO", [], "default")
        this.addComponent(new TextLabel(), {fillStyle:"black", font:"40px Times", text:"HAPPY BDAY NEMMA JEAN!!!"})
        //this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new YAYController)
        //this.transform.scale = new Vector2(1,1)
    }
}
