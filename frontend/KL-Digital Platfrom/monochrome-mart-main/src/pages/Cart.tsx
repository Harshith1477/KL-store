import { Link } from "react-router-dom";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-container py-24 text-center fade-in">
        <ShoppingBag className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-display text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full">
          Browse Products <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen fade-in"
      style={{
        background: "radial-gradient(ellipse 60% 40% at 50% -10%, hsl(264 70% 94%) 0%, transparent 80%), white"
      }}
    >
      <div className="page-container py-12">
        <h1 className="font-display text-4xl font-bold mb-10 text-foreground">Your Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-6 p-5 bg-white border border-border rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <Link to={`/products/${product.id}`} className="w-24 h-24 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <Link to={`/products/${product.id}`} className="font-display font-bold text-lg hover:text-accent transition-colors truncate">{product.name}</Link>
                  <p className="text-accent font-bold mt-1">₹{product.price}</p>
                  <div className="flex items-center gap-3 mt-4">
                    <button onClick={() => updateQuantity(product.id, quantity - 1)} className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-sm font-bold w-6 text-center">{quantity}</span>
                    <button onClick={() => updateQuantity(product.id, quantity + 1)} className="h-8 w-8 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors">
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between py-2">
                  <button onClick={() => removeFromCart(product.id)} className="text-muted-foreground hover:text-destructive transition-colors p-1">
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <p className="font-display font-extrabold text-lg text-foreground">₹{product.price * quantity}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-border rounded-2xl p-8 h-fit sticky top-28 shadow-lg">
            <h2 className="font-display text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 text-sm font-medium">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground font-bold">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-accent font-bold">FREE</span>
              </div>
            </div>
            <div className="border-t border-border mt-6 pt-6 flex justify-between font-display font-extrabold text-xl text-foreground">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>
            <Link
              to="/checkout"
              className="mt-8 w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              Secure Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
