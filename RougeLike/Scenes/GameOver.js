class GameOver extends Scene{
    constructor(){
        super("skyblue")

        this.instantiate(new RestartButton(), new Vector2(0,100))
    }
}