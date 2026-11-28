class Level02Controller extends Component{
    start(){
        this.textCountDown = 3
        this.goldenCountDown = 4
        this.textChange == false
        this.isDone = true

    }
    update(){

        if (!this.textChange){
            this.textCountDown -= Time.deltaTime
        }
        

        if (this.textCountDown <= 0 || this.textChange == true){
            //console.log("newtext")
            this.textChange = true
            this.goldenCountDown -= Time.deltaTime
            GameObjects.find("WelcomeText").getComponent(MultiLineTextLabel).text = "Ok, I see the issue, you must collect the golden objects from your golden year in order to progress to 28!"


        
        }


        if(this.goldenCountDown <= 0 && this.isDone == true){
            this.isDone = false
            this.goldenPortal = instantiate(new GoldenPortal(), new Vector2(-50,250))
            this.goldenPortal.addComponent(new TextLabel())
            this.goldenPortal.getComponent(TextLabel).text = "Enter for your first item"
            this.goldenPortal.getComponent(TextLabel).font = "1px Times"
            this.goldenPortal.getComponent(TextLabel).fillStyle = "black"
            this.goldenPortal.getComponent(TextLabel).textAlign = "center"
            
        }


        
    }
}
