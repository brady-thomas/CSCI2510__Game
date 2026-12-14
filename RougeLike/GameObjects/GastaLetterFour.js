class GastaLetterFour extends GameObjects{
    constructor(){
        super("GastaLetterFour", ["GastaLetterFour"], "labels")

        this.addComponent(new MultiLineTextLabel(), {fillStyle: "black", font: "32px VT323", maxWidth: 400,
             text: "You owe ¢800, this is your final warning, surrender now or pay ¢2000 by next week.          --- GASTA"})
    }

}