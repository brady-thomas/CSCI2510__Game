class EndScene extends Scene{
    constructor(){
        super("lightcyan")
        //this.instantiate(new MainController())

        this.instantiate(new SquareGameObject(), new Vector2(-300, 0))
        this.instantiate(new PortalGameObject(), new Vector2(300,0))

        this.instantiate(new EndText(), new Vector2(-300,-300))

        // const text = instantiate(new GameObjects(), new Vector2(0,0))
        // text.addComponent(new MultiLineTextLabel(), {fillStyle:"black", font:"40px Times", text:"Now you are finally able to pass into the new age of 28, and while it is no longer your golden year, I hope you are able to enjoy it just the same. You have accomplished so much this past year and we are all so proud of you! Here's to more adventures!", maxWidth:900})


    }
}
