class PortalGameObject extends GameObjects{
    constructor(){
    super("Portal", ["Portal"], "foreground")


    this.addComponent(new Polygon(), {fillStyle:"darkmagenta", points:Assets.square})

    this.addComponent(new Collider())
    this.addComponent(new PortalController())

    this.transform.scale = new Vector2(30, 50)
    }
}