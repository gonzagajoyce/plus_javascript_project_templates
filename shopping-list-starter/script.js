let shoppingListItems = ["milk", "eggs", "bread"];

// Here we grab the ul from the HTML
let listElement = document.getElementById("shopping-list-items");

for (const shoppingItem of shoppingListItems) {
  console.log(shoppingItem)
  // We create a list element
  let itemElement = document.createElement("li");
 
  // Add the inner text to the list element
itemElement.innerText = shoppingItem;
 
  // Add the list element to the ul
listElement.appendChild(itemElement);
}


const addItem = () => {
    let input = document.getElementById("new-item-text");
    let item = input.value;
    shoppingListItems = [...shoppingListItems, item];

    input.value = "";
    updateItems();
};

const updateItems = () => {
    let listElement = document.getElementById("shopping-list-items");
    listElement.innerHTML = "";

    for (const shoppingItem of shoppingListItems) {
        let itemElement = document.createElement("li");
        itemElement.innerText = shoppingItem;
        listElement.appendChild(itemElement);
    }
};

const clearList = () => {
    shoppingListItems = [];
    updateItems();
};

updateItems();

