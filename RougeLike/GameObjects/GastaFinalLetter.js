class GastaFinalLetter extends GameObjects {
    constructor() {
        super("GastaFinalLetter", ["GastaFinalLetter"], "labels")
        this.addComponent(new MultiLineTextLabel(), { fillStyle: "black", font: "32px VT323", maxWidth: 400, text: "Pay up the ¢2000. You clearly have a little more skill than we first thought. We'd like to congratulate you on outclassing us, and would like to inform you that freeplay is coming soon.                    --- GASTA" })
    }
}       