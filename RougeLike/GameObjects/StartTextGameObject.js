class StartTextGameObject extends GameObjects{
    constructor(){
        super("StartText", ["StartText"], "labels")

        this.addComponent(new TextLabel(), {text: "Click To Start", font: "30px Sixtyfour", fillStyle: "white", textAlign: "center"})
        





    }
}