import { ExampleController } from './controllers/ExampleController.js';
import { foodController } from './controllers/vendorController.js';




class App {



  foodController = new foodController()














  test() {
    console.log('rat')
  }


}

window['app'] = new App()


