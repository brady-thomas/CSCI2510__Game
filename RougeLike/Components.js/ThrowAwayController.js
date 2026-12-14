class ThrowAwayController extends Component{
    start(){
        
        this.inventoryDict = {}
        this.currentPlayerItems = []    
        Globals.choicesMade = 0
        for (let item of Globals.playerItems) {
            //console.log(typeof item)
            if (item == "Empty")
                continue
                
            if (!this.inventoryDict[item]) {
                this.currentPlayerItems.push(item) 
                this.inventoryDict[item] = 0
            }

            this.inventoryDict[item]++
        }

        this.itemIndex = 0

        this.item = this.currentPlayerItems[this.itemIndex]

        while(Globals.choiceOnScreen.includes(this.item)){
            
            if (this.itemIndex >= this.currentPlayerItems.length){
                this.gameObjects.destroy()
                return
                
            }
            this.item = this.currentPlayerItems[this.itemIndex]
            this.itemIndex++
            // if (this.itemIndex > this.currentPlayerItems.length){
            //     this.gameObjects.destroy()
                
            // }
        }

        // if (Globals.choiceOnScreen.includes(this.item)) {
        //     this.gameObjects.destroy()
        //     return
        // }

        Globals.choiceOnScreen.push(this.item)
        

        console.log(this.item)


        this.itemShow = instantiate(Globals.toppingsFactory[this.item](), this.transform.position.clone())

        this.itemNum = instantiate(Globals.toppingsFactory["TextLabel"](), this.transform.position.clone().plus(new Vector2(70, 50)))

        this.itemNum.getComponent(TextLabel).text = this.inventoryDict[this.item]
        this.itemNum.getComponent(TextLabel).textAlign = "center"
        this.itemNum.getComponent(TextLabel).font = "30px Sixtyfour"
        this.itemNum.getComponent(TextLabel).fillStyle = "white"



        
    }   



    fixedUpdate(){
        if (this.itemShow){
            this.itemShow.getComponent(Polygon).transform.scale = new Vector2(2.5, 2)

            this.itemNum.getComponent(TextLabel).text = this.inventoryDict[this.item]

            if (this.item == "Cheese"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(4.5, 4.5)
            }
            if (this.item == "Tomato"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(2, 2)
            }
            if (this.item == "Bacon"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(2.5, 1.2)
            }
            if (this.item == "Ranch" || this.item == "Mustard" || this.item == "Salami" || this.item == "Pickle"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(1.5, 2)
            }
        }
    }


    onMouseOver(){
        //console.log("Mouse Over")
        if(this.itemShow){
            this.itemShow.getComponent(Polygon).transform.scale = new Vector2(3.5, 2.8)

            if (this.item == "Cheese"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(6, 6)

            }
            if (this.item == "Tomato" || this.item == "MeatBall"){
                this.itemShow.getComponent(Polygon).transform.scale = new Vector2(3.5, 3.5)
            }



            if(Input.mouseButtonsDownThisFrame.includes(0) && this.inventoryDict[this.item] > 0 && Globals.choicesMade < 3){
                this.inventoryDict[this.item]--
                Globals.choicesMade++

                Globals.itemsRemoved.push(this.item)

            }

        }
    }



}