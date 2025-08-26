import { AppState } from "../AppState.js"




class VendorService {

  addQuarter() {
    AppState.cash += 0.25
    console.log(AppState.cash)
  }


  buyFood(animal) {
    const foodBought = AppState.foods.find((food) => food.food == animal)

    console.log(foodBought.price)
    if (AppState.cash >= foodBought.price) {
      console.log(foodBought.price)
      AppState.cash -= foodBought.price
    }

  }

}





export const vendorService = new VendorService()