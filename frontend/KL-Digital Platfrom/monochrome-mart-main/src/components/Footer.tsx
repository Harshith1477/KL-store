import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary/20 border-t border-border mt-24">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <Link to="/home" className="flex items-center gap-2">
              <img src="/kl-store-logo.png" alt="KL Store Logo" className="h-8 w-auto object-contain grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
              <span className="font-display text-2xl font-bold tracking-tight">KL Store</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Elevating everyday life through thoughtfully designed objects. Experience the perfect blend of form and function.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 rounded-full bg-background border border-border text-muted-foreground hover:text-accent hover:border-accent transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 border-b border-accent/20 pb-2 inline-block">
              Navigation
            </h4>
            <ul className="space-y-4">
              <li><Link to="/home" className="text-sm text-muted-foreground hover:text-accent transition-colors">Home</Link></li>
              <li><Link to="/home" onClick={() => setTimeout(() => document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" }), 100)} className="text-sm text-muted-foreground hover:text-accent transition-colors">All Products</Link></li>
              <li><Link to="/cart" className="text-sm text-muted-foreground hover:text-accent transition-colors">Shopping Cart</Link></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-accent transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 border-b border-accent/20 pb-2 inline-block">
              Shop By
            </h4>
            <ul className="space-y-4">
              <li><Link to="/home" onClick={() => setTimeout(() => document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" }), 100)} className="text-sm text-muted-foreground hover:text-accent transition-colors">New Arrivals</Link></li>
              <li><Link to="/home" onClick={() => setTimeout(() => document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" }), 100)} className="text-sm text-muted-foreground hover:text-accent transition-colors">Best Sellers</Link></li>
              <li><Link to="/home?category=Electronics" onClick={() => setTimeout(() => document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" }), 100)} className="text-sm text-muted-foreground hover:text-accent transition-colors">Tech Accessories</Link></li>
              <li><Link to="/home?category=Furniture%20%26%20Decor" onClick={() => setTimeout(() => document.getElementById("all-products")?.scrollIntoView({ behavior: "smooth" }), 100)} className="text-sm text-muted-foreground hover:text-accent transition-colors">Home Decor</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-widest mb-6 border-b border-accent/20 pb-2 inline-block">
              Visit Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={18} className="text-accent mt-0.5 shrink-0" />
                <span>123 Design Square, Creative District<br />New Delhi, India 110001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail size={18} className="text-accent shrink-0" />
                <a href="mailto:hello@klstore.in" className="hover:text-accent transition-colors">hello@klstore.in</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone size={18} className="text-accent shrink-0" />
                <span>+91 (011) 2345-6789</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2026 KL Store. All rights reserved. Built with precision.
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-accent transition-colors">Shipping Info</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
