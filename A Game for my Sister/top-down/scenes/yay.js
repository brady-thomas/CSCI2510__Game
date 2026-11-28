class yay extends Scene{
    constructor(){
        super("hotpink")
        //const text = this.instantiate(new GameObjects(), new Vector2(-100,0))
        this.instantiate(new YAYGO(), new Vector2(-600,0))
        //this.instantiate(new MainController())
    }
}
