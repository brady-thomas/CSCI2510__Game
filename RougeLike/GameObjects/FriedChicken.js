class FriedChicken extends GameObjects{
    constructor(){
        super("FriedChicken", ["FriedChicken"], "toppings")

        this.addComponent(new Polygon(), {fillStyle: "chocolate", points:[
            new Vector2(-15,-15),
            new Vector2(-15,15),
            new Vector2(15,15),
            new Vector2(15,-15),
        ]})

        this.addComponent(new Polygon(), {fillStyle: "peru", points: Assets.tomato})

        this.transform.scale = new Vector2(2, 2)

        this.addComponent(new ToppingController())
    }
}