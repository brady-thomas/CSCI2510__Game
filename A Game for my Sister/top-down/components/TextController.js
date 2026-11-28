class TextController extends Component{
    start(){
        this.text = GameObjects.find("WelcomeText")

    }



    update(){
        if (Globals.sceneCount != 0){
            this.text.getComponent(MultiLineTextLabel).text = Globals.text[Globals.textCount]

        }


        if (Globals.goldenCount == 3){
            console.log(Globals.textCount)
            Globals.textCount = 4
            //this.text.getComponent(MultiLineTextLabel).text = "Now you are finally able to pass into the new age of 28, and while it is no longer your golden year, I hope you are able to enjoy it just the same. You have accomplished so much this past year and we are all so proud of you! Here's to more adventures!"
        }
    }

}