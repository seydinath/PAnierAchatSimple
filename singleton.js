// Modèle Singleton : panier d'achat

const CartSingleton = (function () {
  let instance;

  function createInstance() {
    let cart = [];

    return {
      addItem(name, quantity, price) {
        if (!name || quantity <= 0 || price < 0) return;
        cart.push({ name, quantity, price });
      },
      viewCart() {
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
      },
      removeItem(name) {
        cart = cart.filter((item) => item.name !== name);
      },
      clearCart() {
        cart = [];
      },
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

// Exemple d'utilisation
// const cart = CartSingleton.getInstance();
// cart.addItem("Apple", 2, 1.5);
// cart.addItem("Orange", 3, 2.0);
// cart.viewCart();
// cart.removeItem("Apple");
// cart.viewCart();
// cart.clearCart();
