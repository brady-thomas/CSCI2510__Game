class ItemController extends Component{
    start(){
        this.goodItems = ["Donut", "Wine", "Snorkle"]
        this.items = GameObjects.findGameObjectsWithTag("item")
        this.complete = false
        
        
    }
    update(){
        if (this.complete){
            this.complete = false


            

            this.goldenTicket = instantiate(new GoldenTicket(), new Vector2(0,-100))
            //this.goldenPortal.addComponent(new TextLabel(), {text:"Items Collected!", font:"1px Times", textAlign:"center", baseline:"top", fillStyle:"black"})

            //Globals.goldenCount++
            //Globals.textCount++ 


        }
            
    }


    onCollisionStay(){
        //console.log("huh")
        if (Input.keysDown.includes("Space")){
            if(this.goodItems.includes(this.gameObjects.name)){
                this.gameObjects.destroy()
                Globals.itemCount++
                console.log(Globals.itemCount)

                if (Globals.itemCount == 3){
                    this.complete = true
                }
            }  
        }

    }
}
