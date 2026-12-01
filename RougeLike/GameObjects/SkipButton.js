class SkipButton extends GameObjects{
    constructor(){
        super("Skip", ["Skip"], "buttons")

        this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.square})

        
        
        this.addComponent(new Collider())
        this.addComponent(new SkipController())
        this.transform.scale = new Vector2(3,1)
    }
}