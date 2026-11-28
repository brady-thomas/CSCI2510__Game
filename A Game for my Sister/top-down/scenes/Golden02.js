class Golden02 extends Scene{
    constructor(){
        super("lemonchiffon")
        //this.instantiate(new MainController())
        this.instantiate(new SquareGameObject(), new Vector2(0,200))

        this.instantiate(new Donut(), new Vector2(-300,0))
        this.instantiate(new Snorkle(), new Vector2(-120,0))
        this.instantiate(new Wine(), new Vector2(300,0))
        this.instantiate(new Mustard(), new Vector2(120,0))
        this.instantiate(new Ham(), new Vector2(200,0))

        this.instantiate(new Hotdog(), new Vector2(0,0))
        
        

        this.instantiate(new WelcomeText(), new Vector2(-500,-300))


    }
}
