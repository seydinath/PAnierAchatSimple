// Programmation procédurale : panier d'achat simple

// Données globales du panier
let cart = [];

// Ajouter un article au panier
function addItem(name, quantity, price) {
  if (!name || quantity <= 0 || price < 0) return;
  cart.push({ name, quantity, price });
}

// Afficher tous les articles et le total
function viewCart() {
  if (cart.length === 0) {
    console.log("Panier vide.");
    return;
  }

  let total = 0;
  cart.forEach((item) => {
    const itemTotal = item.quantity * item.price;
    total += itemTotal;
    console.log(
      `${item.name} (x${item.quantity}) - ${itemTotal.toFixed(2)} TND`
    );
  });

  console.log(`Total : ${total.toFixed(2)} TND`);
}

// Supprimer un article par son nom
function removeItem(name) {
  cart = cart.filter((item) => item.name !== name);
}

// Vider le panier
function clearCart() {
  cart = [];
}

// Exemple d'utilisation
// addItem("Apple", 2, 1.5);
// addItem("Orange", 3, 2.0);
// viewCart();
// removeItem("Apple");
// viewCart();
// clearCart();
