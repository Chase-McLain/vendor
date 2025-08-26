












export class food {
  constructor(food, price, image) {
    this.food = food
    this.price = price
    this.image = image
  }

  get animalCard() {
    return `
      <div class="col-md-2 foodstuffbox m-1" onclick="app.foodController.purchaseFood('${this.food}')">
        <img class="foodstuff img-fluid pt-1" src="${this.image}" alt="animal">
          <b>${this.food}</b>
          <p>Price: $ ${this.price} $</p>
      </div>`
  }





}