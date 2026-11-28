class Golden01 extends Scene{
    constructor(){
        super("lemonchiffon")
        //this.instantiate(new MainController())

        

        this.instantiate(new Line(), new Vector2(0,0))
        this.instantiate(new Line(), new Vector2(0,-50))
        this.instantiate(new Line(), new Vector2(0,-100))
        this.instantiate(new Line(), new Vector2(0,50))
        this.instantiate(new Line(), new Vector2(0,100))

        this.instantiate(new EvilMusic(), new Vector2(0,0))
        this.instantiate(new EvilMusic(), new Vector2(-410,50))
        this.instantiate(new EvilMusic(), new Vector2(150,-50))
        this.instantiate(new EvilMusic(), new Vector2(300,-100))
        this.instantiate(new EvilMusic(), new Vector2(0,100))

        this.instantiate(new GoldenMusic(), new Vector2(0, -200))
        
        this.instantiate(new SquareGameObject(), new Vector2(0,200))

    }
}
