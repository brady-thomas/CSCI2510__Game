class LongBoardController extends Component{
    start(){
        this.longBoard = GameObjects.find("LongBoard")
        this.main = GameObjects.find("SquareGameObject")
        console.log(this.main)

        this.ride = false

        this.holdSpaceTxt = instantiate(new GameObjects(), this.transform.position.clone().plus(0,100))
        this.holdSpaceTxt.addComponent(new TextLabel(), {fillStyle:"black", text:"Hold Space to ride", font:"20px Times"})
    }
    fixedUpdate(){
        this.holdSpaceTxt.getComponent(TextLabel).text = " "




    }


    update(){
        
    }




    onCollisionStay(other){
        console.log("touched")

        
        this.holdSpaceTxt.getComponent(TextLabel).text =  "press Space to ride"

        if (other == this.main && Input.keysDownThisFrame.includes("Space")){
            console.log("touched")

            SceneManager.loadScene(Ride)
            //this.main.transform.position = this.longBoard.transform.position.clone()
            
        }
    }
}
