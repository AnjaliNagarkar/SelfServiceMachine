var products = [
    {
        "photo": "img/big-mac.png",
        "name": "Big Mac",
        "price": 60,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/mc-chicken.png",
        "name": "Mc Chicken",
        "price": 100,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/double-cb.png",
        "name": "Double Cheese Burger",
        "price": 89,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/fries.png",
        "name": "Fries",
        "price": 79,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/nuggets.png",
        "name": "Mc Nuggets",
        "price": 89,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/salad.png",
        "name": "Salad",
        "price": 79,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/cola.png",
        "name": "Coke",
        "price": 60,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/lipton.png",
        "name": "Ice Tea",
        "price": 120,
        "active": false,
        "quantity": 1
    },
    {
        "photo": "img/water.png",
        "name": "Water",
        "price": 40,
        "active": false,
        "quantity": 1
    }
];
 
const selfservicemachine = {
  data() {
    return {
      products: JSON.parse(localStorage.getItem("products")) || window.products
    };
  },

  methods: {
    total: function () {
      var total = 0;

      this.products.forEach(function (item) {
        if (item.active) {
          total += item.price * item.quantity;
        }
      });

      return total.toFixed(2);
    }
  },

  watch: {
    products: {
      handler(newProducts) {
        localStorage.setItem("products", JSON.stringify(newProducts));
      },
      deep: true
    }
  }
};

Vue.createApp(selfservicemachine).mount("#app");
