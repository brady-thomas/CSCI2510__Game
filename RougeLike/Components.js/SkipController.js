class SkipController extends Component{


    start(){
        this.choiceSelected = false
        this.text = GameObjects.find("ContinueTextLabel")
        
    }

    fixedUpdate(){
        this.transform.scale = new Vector2(3,1)
        this.text.transform.scale = new Vector2(1,1)
        if (this.choiceSelected){

            for (let picker of GameObjects.findGameObjectsWithTag("PickGameObject")){
                picker.destroy()
            }
            for (let desc of GameObjects.findGameObjectsWithTag("Description")){
                desc.destroy()
            }

            Globals.choiceOnScreen = []

            SceneManager.loadScene(SlotScene)

        }
    }



    onMouseOver(){
        this.transform.scale = new Vector2(5,1.7)
        this.text.transform.scale = new Vector2(1.4,1.2)

        if(Input.mouseButtonsDownThisFrame.includes(0)){
            this.choiceSelected = true

        }
    }

}