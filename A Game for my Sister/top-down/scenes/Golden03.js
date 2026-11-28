class Golden03 extends Scene{
    constructor(){
        super("lemonchiffon")

        this.instantiate(new SquareGameObject(), new Vector2(0,300))
        this.instantiate(new WelcomeText(), new Vector2(-500,-300))
        //this.instantiate(new MainController())

        this.instantiate(new Student(), new Vector2(-300,0))
        this.instantiate(new Student(), new Vector2(-400,0))
        this.instantiate(new Student(), new Vector2(-200,0))
        this.instantiate(new Student(), new Vector2(-100,0))
        this.instantiate(new Student(), new Vector2(0,0))
        this.instantiate(new Student(), new Vector2(100,0))
        this.instantiate(new Student(), new Vector2(200,0))
        this.instantiate(new Student(), new Vector2(300,0))
        //this.instantiate(new Student(), new Vector2(400,0))

        this.instantiate(new Student(), new Vector2(-300,100))
        this.instantiate(new Student(), new Vector2(-400,100))
        this.instantiate(new Student(), new Vector2(-200,100))
        this.instantiate(new Student(), new Vector2(-100,100))
        this.instantiate(new Student(), new Vector2(0,100))
        this.instantiate(new Student(), new Vector2(100,100))
        this.instantiate(new Student(), new Vector2(200,100))
        this.instantiate(new Student(), new Vector2(300,100))
        

        this.instantiate(new Student(), new Vector2(-300,-100))
        this.instantiate(new Student(), new Vector2(-400,-100))
        this.instantiate(new Student(), new Vector2(-200,-100))
        this.instantiate(new Student(), new Vector2(-100,-100))
        this.instantiate(new Student(), new Vector2(0,-100))
        this.instantiate(new Student(), new Vector2(100,-100))
        this.instantiate(new Student(), new Vector2(200,-100))
        this.instantiate(new Student(), new Vector2(300,-100))
        
        
    }
}
