class FallingTurret extends GameObjects{
    constructor(){
        super("FallingTurret", ["FallingTurret"], "toppings")
        this.addComponent(new FallingItems())
        this.addComponent(new RigidBody(), {gravity:0})
    }
}