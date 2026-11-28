class WelcomeText extends GameObjects{
    constructor(){
        super("WelcomeText", ["WelcomeText"], "default")


        this.addComponent(new MultiLineTextLabel(), {fillStyle:"black", text:"Happy B-Day Big Sis, welcome to your bday present! Use " + 
            "WASD/Arrow Keys to reach the portal into your 28th year", font:"40px Times", maxWidth:900
        })  


        this.addComponent(new TextController())
    }
}