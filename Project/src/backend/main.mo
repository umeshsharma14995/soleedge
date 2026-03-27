import Map "mo:core/Map";
import Text "mo:core/Text";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  type Product = {
    id : Nat;
    name : Text;
    price : Nat;
    category : Category;
    isNew : Bool;
    isFeatured : Bool;
  };

  type Category = {
    #sneakers;
    #apparel;
  };

  type Collection = {
    id : Nat;
    name : Text;
    description : Text;
    tag : Tag;
  };

  type Tag = {
    #newSeason;
    #bestseller;
    #other;
  };

  type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  let products = Map.empty<Nat, Product>();
  let collections = Map.empty<Nat, Collection>();
  let carts = Map.empty<Text, List.List<CartItem>>();
  let newsletterSubscribers = Map.empty<Text, ()>();

  let adminPrincipal = "2vxsx-fae" ; // Replace with actual admin principal

  func isAdmin(caller : Principal) : Bool {
    caller.toText() == adminPrincipal;
  };

  public query ({ caller }) func getProduct(id : Nat) : async ?Product {
    products.get(id);
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray();
  };

  public query ({ caller }) func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(
      func(product) { product.category == category }
    );
  };

  public query ({ caller }) func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(func(product) { product.isFeatured });
  };

  public query ({ caller }) func getAllCollections() : async [Collection] {
    collections.values().toArray();
  };

  public shared ({ caller }) func addToCart(sessionId : Text, productId : Nat, quantity : Nat) : async () {
    let cart = switch (carts.get(sessionId)) {
      case (null) { List.empty<CartItem>() };
      case (?cartList) { cartList };
    };

    let updatedCart = cart.filter(func(item) { item.productId != productId });
    let newItem = {
      productId;
      quantity;
    };

    let finalCart = List.empty<CartItem>();
    finalCart.add(newItem);
    finalCart.addAll(updatedCart.values());
    carts.add(sessionId, finalCart);
  };

  public shared ({ caller }) func removeFromCart(sessionId : Text, productId : Nat) : async () {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart does not exist") };
      case (?cart) {
        let updatedCart = cart.filter(func(item) { item.productId != productId });
        carts.add(sessionId, updatedCart);
      };
    };
  };

  public query ({ caller }) func getCart(sessionId : Text) : async [CartItem] {
    switch (carts.get(sessionId)) {
      case (null) { Runtime.trap("Cart does not exist") };
      case (?cart) { cart.toArray() };
    };
  };

  public shared ({ caller }) func subscribeToNewsletter(email : Text) : async () {
    newsletterSubscribers.add(email, ());
  };

  public query ({ caller }) func getSubscribers() : async [Text] {
    if (not isAdmin(caller)) {
      Runtime.trap("Access denied. Admin only.");
    };
    newsletterSubscribers.keys().toArray();
  };
};
