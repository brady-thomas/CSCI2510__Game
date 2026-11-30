class ContinueButtonController extends Component{

    start(){
        this.textLabel = GameObjects.find("ContinueTextLabel")

        
        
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


        //console.log("Mouse")
    }



}

