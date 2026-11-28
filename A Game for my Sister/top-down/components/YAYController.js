class YAYController extends Component{
    start(){
        this.direction = 1
        this.speed = 2

        this.itemCooldown = .5

        this.itemFalling

        

        this.items = ["Donut", "Snorkle", "Wine", "GoldenMusic", "GoldenTicket", "GoldenLanyard"]

        this.itemsFact = {"Donut": () => new Donut(),
                    "Snorkle": () => new Snorkle(),
                    "Wine": () => new Wine(),
                    "GoldenMusic": () => new GoldenMusic(),
                    "GoldenTicket": () => new GoldenTicket(),
                    "GoldenLanyard": () => new Lanyard(),}

    }
    fixedUpdate(){
        this.transform.scale = this.transform.scale.clone().plus(new Vector2(this.speed * this.direction * Time.deltaTime, this.speed * this.direction * Time.deltaTime)) 
        

        if(this.transform.scale.x > 2.5){
            this.direction = -1
        }
        if (this.transform.scale.x < 1){
            this.direction = 1
        }


        this.itemCooldown -= Time.deltaTime

        if(this.itemCooldown <= 0){

            this.itemCooldown = .5
            const random = Math.floor(Math.random() * 6)
            const v2X = (Math.random() * 1000) - 500
            this.itemFalling = instantiate(this.itemsFact[this.items[random]](), new Vector2(v2X, -500))
            this.itemFalling.addComponent(new RigidBody(), {gravity: 150})

            
        }
        this.fallings = GameObjects.findGameObjectsWithTag("item")
        for (const item of this.fallings){
            if (item.transform.position.y > 1000){
                item.destroy()
            }
        }
        
        
    }



}   

    