class Grill extends GameObjects{
    constructor(){
        super("Grill", ["Grill"], "toppings")

        this.addComponent(new Polygon(), {fillStyle: "dimgray", points:[
            new Vector2(-15,-15),
            new Vector2(-15,15),
            new Vector2(15,15),
            new Vector2(15,-15),
        ]})

        this.addComponent(new Polygon(), {fillStyle: "dimgray", points: Assets.tomato})


        this.addComponent(new Polygon(), {fillStyle: "black", points:Assets.square})




        this.addComponent(new Polygon(), {fillStyle: "red", points: [
            new Vector2(-15,5),
            new Vector2(0,-25),
            new Vector2(15,5),
            
        ]})


        this.addComponent(new Polygon(), {fillStyle: "darkorange", points: [
            new Vector2(-10,5),
            new Vector2(0,-20),
            new Vector2(10,5),
            
        ]})
        
        this.addComponent(new Polygon(), {fillStyle: "gold", points: [
            new Vector2(-17,5),
            new Vector2(-12,-5),
            new Vector2(-7,5),
            
        ]})

        this.addComponent(new Polygon(), {fillStyle: "gold", points:[
            new Vector2(17, 5),
            new Vector2(12, -5),
            new Vector2(7, 5),



        ]})


        

        this.transform.scale = new Vector2(2, 2)

        this.addComponent(new ToppingController())
    


        
    }
}