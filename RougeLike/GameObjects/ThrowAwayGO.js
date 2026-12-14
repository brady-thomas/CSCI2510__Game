class ThrowAwayGO extends GameObjects{
    constructor(){
        super("ThrowAway", ["ThrowAway"], "toppings")

        this.addComponent(new ThrowAwayController())
        this.addComponent(new Collider(), {points:Assets.square})
        this.transform.scale = new Vector2(5, 5)
    }
}