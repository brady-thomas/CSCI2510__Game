class MainScene extends Scene{
  constructor(){
    super("lightcyan")
    this.instantiate(new SquareGameObject(), new Vector2(0,0), 0)

    this.instantiate(new WelcomeText(), new Vector2(-500, -300))

    this.instantiate(new PortalGameObject(), new Vector2(500, 0))


    //this.instantiate(new Lanyard(), new Vector2(0,0))
  }
}
