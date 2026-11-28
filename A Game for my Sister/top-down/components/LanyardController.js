class LanyardController extends Component{
    start(){
        
    }
    update(){
        
    }

    onCollisionStay(other){
        let main = GameObjects.find("SquareGameObject")
        if (other == main){
            this.gameObjects.destroy()
            this.goldenPortal = instantiate(new GoldenPortal(), new Vector2(100,-150))
            this.goldenPortal.addComponent(new TextLabel(), {text:"Golden Lanyard Collected!", font:"1px Times", textAlign:"center", baseline:"top", fillStyle:"black"})

            //Globals.goldenCount++
            //Globals.textCount++ 
            Globals.isComplete = true
            
        }
    }
}

