class StudentController extends Component{
    start(){
        this.redTimer = 10
        this.grace = 3
        this.totalTimer = 15
        this.isRed = false
        this.isComplete = true
        
    }


    update(){
        this.grace -= Time.deltaTime
        if (this.grace <= 0){
            this.totalTimer -= Time.deltaTime
            let rando = Math.random()

            if (rando > .95){
                if (Globals.redCount < 5){
                    Globals.redCount++
                
                this.isRed = true
                
                this.gameObjects.getComponent(Polygon).fillStyle = "red"
                }
            }

            if (this.isRed){
                this.redTimer -= Time.deltaTime
                if (this.redTimer <= 0){
                    console.log("gameOver")
                    
                    

                    //SceneManager.loadScene(Golden03)
                }
            }


            if (this.totalTimer <= 0 && this.isComplete == true){
                this.isComplete = false
                this.isRed = false
                this.gameObjects.destroy()
                this.goldenPortal = instantiate(new Lanyard(), new Vector2(0,300))
            }


        }
        
        
    }


    onCollisionStay(){
        //console.log(this.isRe)
        if (this.isRed){
            Globals.redCount--
            this.isRed = false
            this.gameObjects.getComponent(Polygon).fillStyle = "dodgerblue"
        }
    }
}
