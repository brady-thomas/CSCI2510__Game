class RestartButton extends GameObjects{
    constructor(){
        super("Restart", ["Restart"], "pause")

        this.addComponent(new Polygon(), {fillStyle:"red", points:Assets.square})

        this.addComponent(new RestartController())

        this.addComponent(new TextLabel(), {fillStyle:"white", text:"Restart", textAlign:"center", textBaseline:"middle", font:"6.5px VT323"})

        this.transform.scale = new Vector2(10,3)

        this.addComponent(new Collider())
    }
}