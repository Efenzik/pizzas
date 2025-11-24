import { getPizzas } from "./api/pizzas.js";
import Handlebars from "handlebars";
import pizzaListTemplate from "bundle-text:./templates/pizza_list.hbs";
const pizzaList = document.querySelector("[data-pizza]");
const refreshPizzaListButton = document.querySelector("[dataRefreshBtn]");
const createForm = document.querySelector("[data-CreatePizzaForm]");

const pizzaListCompile = Handlebars.compile(pizzaListTemplate);

const loadPizzas = async () => {
  const pizza = await getPizzas();
  pizzaList.innerHTML = pizzaListCompile(pizza);
  console.log(pizza);
};
const handleRefreshPizzaList = async () => {
  await loadPizzas();
};

refreshPizzaListButton.addEventListener("click", handleRefreshPizzaList);

const handleCreatePizza = async (event) => {
  event.preventDefault();
  const ingredients = event.target.pizzaIngredients.value
    .split(",")
    .map((str) => str.trim());
  const newPizza = {
    name: event.target.pizzaName.value,
    price: event.target.pizzaPrice.value,
    ingredients: ingredients,
    image: event.target.pizzaImage.value,
  };

  const result = await createPizza(newPizza);
  loadPizzas();
  event.target.reset(result);
};

createForm.addEventListener("submit", handleCreatePizza);

loadPizzas();
// console.log(pizzaListTemplate);
