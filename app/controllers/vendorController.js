import { AppState } from "../AppState.js"
import { vendorService } from "../services/vendorService.js"












export class foodController {
  constructor() {
    this.drawFoodOptions()
    this.drawCash()
    AppState.on('cash', this.drawCash)
  }

  drawFoodOptions() {
    let foodOptionElement = document.getElementById('food-options')
    let optionContent = ''
    AppState.foods.forEach((food) => {
      optionContent += food.animalCard
    })
    foodOptionElement.innerHTML = optionContent
  }

  addQuarter() {
    vendorService.addQuarter()

  }


  drawCash() {
    let cashElement = document.getElementById('cash')
    cashElement.innerHTML = ''
    cashElement.innerHTML = `<h1>$ ${AppState.cash}</h1>`


  }

  purchaseFood(animal) {
    vendorService.buyFood(animal)



  }



}
