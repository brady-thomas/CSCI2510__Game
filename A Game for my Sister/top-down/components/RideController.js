class RideController extends Component{
    speed = 500
    direction = 1

    start(){
       this.longBoard = GameObjects.find("LongBoard")
       this.longBoard.getComponent(RigidBody).gravity = 10
    }


    fixedUpdate(){
        this.transform.position.x += this.speed * Time.deltaTime * this.direction
        this.longBoard.transform.position.x += this.speed * Time.deltaTime * this.direction

        if (this.transform.position.x > 450)
            this.direction = -1
        if (this.transform.position.x < -450)
            this.direction = 1
        
    }


}
