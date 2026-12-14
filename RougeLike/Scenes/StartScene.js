class StartScene extends Scene{
    constructor(){
        super("skyblue")

        this.instantiate(new FallingTurret(), new Vector2(0,-700))

        const text = this.instantiate(new ContinueTextLabel(), new Vector2(0,-100))
        text.getComponent(TextLabel).text = "Sandwich Slot Machine"
        text.getComponent(TextLabel).textAlign = "center"
        text.getComponent(TextLabel).font = "50px Sixtyfour"
        text.getComponent(TextLabel).align = "left"
        text.getComponent(TextLabel).fillStyle = "gold"

        this.instantiate(new StartTextGameObject(), new Vector2(10, 125))
        this.instantiate(new StartButton(), new Vector2(10, 125))


        //this.instantiate(new Mustard(), new Vector2(-500, -200))
        //this.instantiate(new Salami(), new Vector2(-100,0))
        //this.instantiate(new FriedChicken(), new Vector2(0,0))
        //this.instantiate(new Grill(), new Vector2(0,0))
        //this.instantiate(new CornedBeef(), new Vector2(0,0))

        //this.instantiate(new Knuckle(), new Vector2(0,0))

        //this.instantiate(new MeatBall(), new Vector2(0,0))

        //this.instantiate(new RestartButton(), new Vector2(10,10))
        // this.instantiate(new MinusGO(), new Vector2(10,10))
        // this.instantiate(new AddGO(), new Vector2(100,10))
    }
}