class Student extends GameObjects{
    constructor(){
        super("Student", ['student'], "foreground")
        this.addComponent(new Polygon(), {fillStyle: 'dodgerblue', points: Assets.square})
        this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        this.addComponent(new StudentController)
        this.transform.scale = new Vector2(15,15)
    }
}
