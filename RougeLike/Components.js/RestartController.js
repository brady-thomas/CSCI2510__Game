class RestartController extends Component{
    start(){

    }



    fixedUpdate(){
        this.transform.scale = new Vector2(10,3)
    }


    onMouseOver(){
        this.transform.scale = new Vector2(9,2.5)



        if (Input.mouseButtonsDownThisFrame.includes(0)){
            SceneManager.loadScene(StartScene)
            
        }
    }




}