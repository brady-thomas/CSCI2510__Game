class SquareGameObject extends GameObjects{
  constructor(){
    super("SquareGameObject", [], "default")
    this.addComponent(new Polygon(), {fillStyle: "hotpink", points: Assets.square})
    this.addComponent(new SquareController())
    this.addComponent(new Collider())
    this.addComponent(new RigidBody(), {gravity:0})
    this.transform.scale = new Vector2(20, 20)
  }
}
