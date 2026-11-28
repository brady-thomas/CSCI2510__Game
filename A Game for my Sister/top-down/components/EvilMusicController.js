class EvilMusicController extends Component{
    start(){
        this.speed = 500
        this.direction = 1
        
    }
    update(){
        this.transform.position.x += this.speed * Time.deltaTime * this.direction
        if(this.transform.position.x > 500)
            this.direction = -1
        if (this.transform.position.x < -500)
            this.direction = 1


        
    }


    onCollisionStay(other){
        let main = GameObjects.find("SquareGameObject")
        if (other == main){
            main.destroy()
            this.newMain = instantiate(new SquareGameObject(), new Vector2(0,200))
            
        }
    }
}
