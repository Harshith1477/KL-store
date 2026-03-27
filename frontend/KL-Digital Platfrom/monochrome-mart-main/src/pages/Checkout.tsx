import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, CreditCard, Banknote, Smartphone } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });
  const [paymentMethod, setPaymentMethod] = useState("upi");

  if (items.length === 0 && !submitted) {
    navigate("/cart");
    return null;
  }

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate email format strictly
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        toast.error("Please provide a valid email address (e.g., name@domain.com)");
        setIsSubmitting(false);
        return;
      }

      if (form.phone.length < 10) {
        toast.error("Please provide a valid phone number.");
        setIsSubmitting(false);
        return;
      }

      const orderId = Math.random().toString(36).substring(2, 10).toUpperCase();

      const response = await fetch('http://localhost:5000/api/send-order-confirmation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName: form.name,
          customerEmail: form.email,
          items: items.map(item => ({
            name: item.product.name,
            quantity: item.quantity,
            price: item.product.price
          })),
          totalPrice,
          paymentMethod,
          orderId
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email confirmation');
      }

      setSubmitted(true);
      clearCart();
      toast.success("Order placed and confirmation email sent!");
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error("Error: Could not connect to the email server. Is the backend running?");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="page-container py-24 text-center fade-in">
        <CheckCircle className="h-16 w-16 mx-auto text-accent mb-4" />
        <h1 className="font-display text-3xl font-bold mb-2">Order Placed!</h1>
        <p className="text-muted-foreground mb-6">Thank you, {form.name}. We'll send a confirmation to {form.email}.</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-medium rounded-full">
          Back to Home
        </Link>
      </div>
    );
  }

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div
      className="min-h-screen fade-in"
      style={{
        background: "radial-gradient(ellipse 60% 40% at 50% -10%, hsl(264 70% 94%) 0%, transparent 80%), white"
      }}
    >
      <div className="page-container py-12">
        <Link to="/cart" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to cart
        </Link>

        <h1 className="font-display text-4xl font-bold mb-10 text-foreground">Secure Checkout</h1>

        <div className="grid lg:grid-cols-2 gap-16">
          <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl border border-border shadow-sm">
            <h2 className="font-display text-xl font-bold border-b border-border pb-4">Shipping Details</h2>
            <div className="space-y-5">
              {[
                { label: "Full Name", field: "name", type: "text", placeholder: "Jane Doe" },
                { label: "Email", field: "email", type: "email", placeholder: "jane@example.com" },
                { label: "Address", field: "address", type: "text", placeholder: "123 Main St, City" },
                { label: "Phone", field: "phone", type: "tel", placeholder: "+91 98765 43210" },
              ].map(({ label, field, type, placeholder }) => (
                <div key={field}>
                  <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">{label}</label>
                  <input
                    type={type}
                    required
                    placeholder={placeholder}
                    value={form[field as keyof typeof form]}
                    onChange={update(field)}
                    className="w-full px-5 py-3 rounded-xl border border-border bg-secondary/20 text-foreground focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent/50 transition-all placeholder:text-muted-foreground/40 font-medium"
                  />
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border">
              <h2 className="font-display text-xl font-bold mb-4">Payment Method</h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { id: "upi", label: "UPI", icon: <Smartphone className="h-5 w-5" /> },
                  { id: "card", label: "Card", icon: <CreditCard className="h-5 w-5" /> },
                  { id: "cod", label: "Cash", icon: <Banknote className="h-5 w-5" /> },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${paymentMethod === method.id
                        ? "border-accent bg-accent/5 text-accent shadow-sm"
                        : "border-border bg-white text-muted-foreground hover:bg-secondary/50"
                      }`}
                  >
                    {method.icon}
                    <span className="text-xs font-bold uppercase tracking-wider">{method.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-6 px-8 py-4 bg-accent text-accent-foreground font-bold rounded-xl hover:shadow-2xl hover:-translate-y-1 transition-all disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isSubmitting ? 'Processing...' : `Complete Order — ₹${totalPrice}`}
            </button>
          </form>

          <div className="bg-white border border-border rounded-2xl p-8 h-fit shadow-lg lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-bold mb-8 border-b border-border pb-4">Order Summary</h2>
            <div className="space-y-6">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center gap-5">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-secondary/30 flex-shrink-0 border border-border">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground font-medium">Quantity: {quantity}</p>
                  </div>
                  <p className="text-sm font-extrabold text-foreground">₹{product.price * quantity}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-8 pt-6 flex justify-between font-display font-extrabold text-2xl text-foreground">
              <span>Grand Total</span>
              <span className="text-accent">₹{totalPrice}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
