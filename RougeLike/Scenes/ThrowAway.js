class ThrowAway extends Scene{
    constructor(){
        super("skyblue")
        this.instantiate(new ThrowAwayTextLabel(), new Vector2(-100,-300))

        this.instantiate(new ThrowAwayGO(), new Vector2(-500,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(-300,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(-100,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(100,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(300,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(500,-150))
        this.instantiate(new ThrowAwayGO(), new Vector2(-500,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(-300,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(-100,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(100,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(300,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(500,50))
        this.instantiate(new ThrowAwayGO(), new Vector2(-500,250))
        this.instantiate(new ThrowAwayGO(), new Vector2(-300,250))
        this.instantiate(new ThrowAwayGO(), new Vector2(-100,250))
        this.instantiate(new ThrowAwayGO(), new Vector2(100,250))
      
        this.instantiate(new ContinueBehaviorButton(), new Vector2(-25,350))
        this.instantiate(new ContinueTextLabel(), new Vector2(-100,355))
        
    }
}   