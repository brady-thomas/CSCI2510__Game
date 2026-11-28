class Snorkle extends GameObjects{
    constructor(){
        super("Snorkle", ["item"], "default")
        this.addComponent(new Polygon(), {fillStyle: 'black', points:[
            new Vector2(2.2,-2.2),
            new Vector2(-2.2,-2.2),
            new Vector2(-2.2,1),
            new Vector2(2.2,1),
        ]}) 
        this.addComponent(new Polygon(), {fillStyle: 'blue', points:[
            new Vector2(2,-2),
            new Vector2(-2,-2),
            new Vector2(-2,.8),
            new Vector2(2,.8),
        ]}) 

        this.addComponent(new Polygon(), {fillStyle: 'black', points:[
            new Vector2(0,-1.2),
            new Vector2(-1.2,.8),
            new Vector2(1.2,.8),
            
        ]}) 


        this.addComponent(new Polygon(), {fillStyle: 'black', points:[
            new Vector2(-3,-2.2),
            new Vector2(-3,1.8),
            new Vector2(-1,1.8),
            new Vector2(-1,1.5),
            new Vector2(-3,1.5),
            new Vector2(-2.7,1.5),
            new Vector2(-2.7,-2.2),
            
        ]}) 
        
        this.addComponent(new Polygon(), {fillStyle: 'lemonchiffon', points: Assets.triangle})
        
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new ItemController())
        this.transform.scale = new Vector2(20,20)
    }
}
