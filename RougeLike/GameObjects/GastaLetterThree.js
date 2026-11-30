class GastaLetterThree extends GameObjects{
    constructor(){
        super("GastaLetterThree", ["GastaLetterThree"], "labels")

        this.addComponent(new MultiLineTextLabel(), {fillStyle: "black", font: "32px VT323", align: "center", maxWidth: 400,
             text: "¢350. Now. Give Up. We Will Crush You. Next Week, ¢800.                   --- GASTA"})



    }
}
    