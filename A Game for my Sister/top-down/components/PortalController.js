class PortalController extends Component{
    start(){

    }




    onCollisionStay(){
        //console.log("next")


        if(Globals.isComplete){
            SceneManager.loadScene(yay)
        }
        else{


            Globals.sceneCount++
            Globals.textCount++
            console.log(Globals.sceneCount)

            SceneManager.loadScene(Globals.scenes[Globals.sceneCount])
        }


        

    }
}