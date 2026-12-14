class GastaPayController extends Component{

    start(){
        this.fee = Globals.gastaFees[Globals.week - 1]
        //console.log(Globals.week)
        this.canPay = Globals.money >= this.fee
        
        this.textLabel = GameObjects.find("PayTextLabel")
        this.gastaLetter = GameObjects.findGameObjectsByType(MultiLineTextLabel)[0]
        console.log(this.gastaLetter)
        
        this.button = GameObjects.find("PayGastaButton")


        if (this.canPay){
            console.log(this.fee)
            this.textLabel.getComponent(TextLabel).text = "Pay ¢" + this.fee
        }

        else{
            //console.log(this.fee)
            this.textLabel.getComponent(TextLabel).text = "Gasta Wins"
            this.gastaLetter.getComponent(MultiLineTextLabel).text =  "We knew you would succumb to our great powers. " +
             "Many have failed before you. We're suprised you made it this far.                --- GASTA"
        }
    }
 


     fixedUpdate(){
        
        this.textLabel.transform.scale = new Vector2(1, 1)
        this.button.transform.scale = new Vector2(1, 1) 

    }
        


    





    onMouseOver(){

        this.textLabel.transform.scale = new Vector2(1.1, 1.1)
        this.button.transform.scale = new Vector2(1.2, 1.2)


        if (Input.mouseButtonsDownThisFrame.includes(0))
            if (this.canPay){
                Globals.money -= this.fee
                SceneManager.loadScene(ThrowAway)
                
            }


            else{
                SceneManager.loadScene(GameOver)
            }





    }

}