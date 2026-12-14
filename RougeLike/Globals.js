class Globals{

    static boot(){

        Globals.day = 0

        Globals.week = 0



        Globals.gastaLetters = [
            GastaOne, GastaTwo, GastaThree, GastaFour, FinalGasta,
        ]

        Globals.gastaFees = [150, 350, 800, 2000, 5000, 10000]


        Globals.money = 100

        

        Globals.playerItems = ["Empty", "Empty", "Empty", "Empty", "Empty",
                            "Empty", "Empty", "Empty", "Empty", "Empty",
                            "Empty", "Empty", "Empty", "Empty", "Empty",
                            "Empty", "Empty", "Empty", "Empty", "Empty", ]


        Globals.inventoryDict = {}

         


        Globals.currentItem = 0


        Globals.choiceOnScreen = []

        Globals.choicesMade = 0

        Globals.itemsRemoved = []

        Globals.currentToppings = [new Turkey(), new Lettuce(), new Tomato(), new Ham(), new Cheese()]


        Globals.currentToppingsString = ["Turkey", "Lettuce", "Tomato", "Ham", "Cheese"]


        Globals.unCommonToppings = [new Bacon(), new Ranch(), new Mustard(), new Salami(), new Pickle()]

        Globals.unCommonToppingsString = ["Bacon", "Ranch", "Mustard", "Salami", "Pickle"]


        Globals.rareToppings = [new FriedChicken(), new Grill(), new CornedBeef()]

        Globals.rareToppingsString = ["FriedChicken", "Grill", "CornedBeef"]

        Globals.epicToppings = [new Knuckle(), new MeatBall()]

        Globals.epicToppingsString = ["Knuckle", "MeatBall"]



        Globals.spinItems = []


        Globals.toppingsFactory = {
        "TextLabel": () => new ContinueTextLabel(),
        "Empty":   () => new Empty(),
        "Turkey":  () => new Turkey(),
        "Lettuce": () => new Lettuce(),
        "Tomato":  () => new Tomato(),
        "Ham":     () => new Ham(),
        "Cheese":  () => new Cheese(),
        "Bacon":   () => new Bacon(),
        "Ranch":   () => new Ranch(),
        "Mustard": () => new Mustard(),
        "Salami":  () => new Salami(),
        "Pickle": () => new Pickle(),
        "FriedChicken": () => new FriedChicken(),
        "Grill": () => new Grill(),
        "CornedBeef": () => new CornedBeef(),
        "Knuckle": () => new Knuckle(),
        "MeatBall": () => new MeatBall(),
        
    }

        

        Globals.currentToppingsCost = {"Turkey": 10, "Lettuce": 10, "Tomato": 10, "Ham": 10, "Cheese": 10, "Bacon": 15, "Ranch": 15, "Mustard": 15, "Salami": 15, "Pickle": 15, "FriedChicken": 25, "Grill": 25, "CornedBeef": 25, "Knuckle": 50, "MeatBall": 50}

        Globals.descriptionsDict = {
            "Turkey": "Turkey:¢10. ¢5 per spin. Turkey Bacon Ranch: If adjacent to bacon AND ranch, gain ¢55.",
            "Lettuce": "Lettuce:¢10. ¢5 per spin.",
            "Tomato": "Tomato:¢10. ¢5 per spin. BLT: If adjacent to bacon AND lettuce, gain ¢35.",
            "Ham": "Ham:¢10.  ¢0 per spin. Porky Pig: + ¢10 per adjacent pork item",
            "Cheese": "Cheese:¢10. ¢0 per spin. Cheese makes everything better: +¢5 per adjacent item.",
            "Bacon": "Bacon:¢15. ¢5 per spin.",
            "Ranch": "Ranch:¢15. ¢5 per spin.",
            "Mustard": "Mustard:¢15. $0 per spin. Mustard on the Beat: 1.5x multiplier for adjacent items.",
            "Salami": "Salami:¢15. ¢2 per spin. Salami Tsunami: +¢2 for every Salami.",
            "Pickle": "Pickle:¢15. ¢10 per spin.",
            "FriedChicken": "Fried Chicken:¢25. ¢10 per spin. Original Cripsy Chicken: If adjacent to pickle, gain ¢105.",
            "Grill": "Grill:¢25. ¢0 per spin. Toasted: gain ¢10 per adjacent item.",
            "CornedBeef": "Corned Beef:¢25. ¢20 per spin. Reuben: If adjacent to cheese AND grill, gain ¢175.",
            "Knuckle": "Knuckle:¢50. ¢400 per spin. Knuckle Sandwich: 15% chance to bankrupt you.",
            "MeatBall": "MeatBall:¢50. ¢5 per spin. MeatBall Sub: 5x ¢ per spun Meatball",
    
        }



    }   

    
}
