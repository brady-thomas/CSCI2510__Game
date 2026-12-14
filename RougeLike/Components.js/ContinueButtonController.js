class ContinueButtonController extends Component{

    start(){
        this.textLabel = GameObjects.find("ContinueTextLabel")

        this.isThrowAwayScene = false
        GameObjects.findGameObjectsWithTag("ThrowAway")
        if (GameObjects.findGameObjectsWithTag("ThrowAway").length > 0){
            this.isThrowAwayScene = true
        }
        

        
        
        this.button = GameObjects.find("ContinueBehaviorButton")
    }
 
     fixedUpdate(){
        
        this.textLabel.transform.scale = new Vector2(1, 1)
        this.button.transform.scale = new Vector2(1, 1) 

    }

    
    onMouseOver(){
        
        this.textLabel.transform.scale = new Vector2(1.1, 1.1)
        this.button.transform.scale = new Vector2(1.2, 1.2)

        if (Input.mouseButtonsDownThisFrame.includes(0)) {


            if (this.isThrowAwayScene){
                //console.log("before: " + Globals.playerItems)
                for(let item of Globals.itemsRemoved){
                    const i = Globals.playerItems.indexOf(item)
                    if (i > -1) {
                        Globals.playerItems[i] = "Empty"
                    
                    }
                }
                Globals.itemsRemoved = []
                Globals.choiceOnScreen = []

                //console.log("after " + Globals.playerItems)
                SceneManager.loadScene(PickOne)
                
            } 
            else{

            



            //console.log(Globals.playerItems)
            
                Globals.day++
                
                for (let topping of GameObjects.findGameObjectsByType(ToppingController)){
                    topping.destroy()
                }

                if (Globals.day % 7 == 0) {
                    console.log(Globals.week)
                    Globals.week += 1
                    SceneManager.loadScene(Globals.gastaLetters[Globals.week])
                } 
                else {
                    SceneManager.loadScene(PickOne)
                }




            }

        }


        //console.log("Mouse")
    }



}

