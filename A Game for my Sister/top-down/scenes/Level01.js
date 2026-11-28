class Level01 extends Scene{
    constructor(){
        super("lightcyan")
        this.instantiate(new SquareGameObject(), new Vector2(-500,0))
        this.instantiate(new PortalGameObject(), new Vector2(500,0))
        
        this.instantiate(new WelcomeText(), new Vector2(-500,-300))

        this.instantiate(new LongBoard(), new Vector2(-500, -200))


    }
}
