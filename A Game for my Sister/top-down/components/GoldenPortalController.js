class GoldenPortalController extends Component{
    start(){
        
    }
    update(){
        
    }

    onCollisionStay(){

        if(Globals.isComplete){
            SceneManager.loadScene(EndScene)
        }


        else{

        SceneManager.loadScene(Globals.goldenScenes[Globals.goldenCount])
        }
        
        
    }
}
