class Hotdog extends GameObjects{
    constructor(){
        super("Hotdog", ['item'], "default")

        this.addComponent(new Polygon(), {fillStyle:"peru", points:[
            new Vector2(.75,1.5),
            new Vector2(-.75,1.5),
            new Vector2(-.75,-1.5),
            new Vector2(.75,-1.5),
        ]})
        this.addComponent(new Polygon(), {fillStyle: 'lightsalmon', points: Assets.square})
        
    
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new HotdogController)
        this.transform.scale = new Vector2(30,10)
    }
}
