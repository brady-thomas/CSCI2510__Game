class EvilMusic extends GameObjects{
    constructor(){
        super("GoldenMusic", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'black', points: Assets.square})
        this.addComponent(new Polygon(), {fillStyle:"black", points:[
            new Vector2(1,-1),
            new Vector2(.5,-1),
            new Vector2(.5,-3.5),
            new Vector2(1,-3.5),

        ]

        })

        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
        this.addComponent(new EvilMusicController)
        this.transform.scale = new Vector2(10,10)
    }
}
