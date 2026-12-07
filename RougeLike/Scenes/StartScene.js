class StartScene extends Scene{
    constructor(){
        super("skyblue")

        this.instantiate(new StartTextGameObject(), new Vector2(10, -25))
        this.instantiate(new StartButton(), new Vector2(10, -25))


        //this.instantiate(new Mustard(), new Vector2(0, 0))
        //this.instantiate(new Salami(), new Vector2(-100,0))
        //this.instantiate(new FriedChicken(), new Vector2(0,0))
        //this.instantiate(new Grill(), new Vector2(0,0))
        //this.instantiate(new CornedBeef(), new Vector2(0,0))

        //this.instantiate(new Knuckle(), new Vector2(0,0))
    }
}