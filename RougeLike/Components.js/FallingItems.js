class FallingItems extends Component{
    start(){
        this.fallingTimer = .5
    }



    fixedUpdate(){
        this.fallingTimer -= Time.deltaTime
        if (this.fallingTimer <= 0){
            this.fallingTimer = 1.5
            this.transform.position.x = Math.random() * 1800 - 900
            this.randomNum = Math.floor(Math.random() * Globals.currentToppingsString.length)
            this.itemFalling = instantiate(Globals.toppingsFactory[Globals.currentToppingsString[this.randomNum]](), this.transform.position.clone())
            //this.randomSpin = instantiate(Globals.toppingsFactory[Globals.currentToppingsString[this.randomNum]](), this.transform.position.clone())
            this.itemFalling.addComponent(new RigidBody(), {gravity:400})
        } 
        
    }
}