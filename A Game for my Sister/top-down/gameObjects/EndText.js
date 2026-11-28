class EndText extends GameObjects{
    constructor(){
        super("EndText", [], "default")

        this.addComponent(new MultiLineTextLabel(),{fillStyle:"black", font:"40px Times", text:"Now you are finally able to pass into the new age of 28, and while it is no longer your golden year, I hope you are able to enjoy it just the same. You have accomplished so much this past year and we are all so proud of you! Here's to more adventures!", maxWidth:900} )
        //this.addComponent(new Polygon(), {fillStyle: 'magenta', points: Assets.triangle})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new EndTextController)
        //this.transform.scale = new Vector2(1,1)
    }
}
