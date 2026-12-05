import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu,
  Search, ShoppingBag, SlidersHorizontal, X, Plus, Minus, Sparkles
} from "lucide-react";
import API from "./api";

const money = (value) => new Intl.NumberFormat("en-PK", {
  style: "currency", currency: "PKR", maximumFractionDigits: 0
}).format(Number(value || 0));

const fallbackImage = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState("");

  const loadProducts = () => {
    setLoading(true);
    setError("");
    API.get("/products", { params: { limit: 100, sort } })
      .then((response) => {
        setProducts(response.data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || "We couldn't connect to the store. Check that your server is running.");
        setLoading(false);
      });
  };

  useEffect(() => { loadProducts(); }, [sort]);

  const categories = useMemo(() => {
    const values = [...new Set(products.map((p) => p.category).filter(Boolean))];
    return ["All", ...values];
  }, [products]);

  const visibleProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = category === "All" || p.category === category;
      const matchesSearch = !term || [p.name, p.description, p.brand, p.category]
        .some((value) => String(value || "").toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item._id === product._id);
      if (found) return current.map((item) => item._id === product._id
        ? { ...item, quantity: Math.min(item.quantity + 1, Number(item.stock || 99)) } : item);
      return [...current, { ...product, quantity: 1 }];
    });
    setNotice("Added to your bag");
    window.setTimeout(() => setNotice(""), 2200);
  };

  const changeQuantity = (id, delta) => {
    setCart((current) => current.map((item) => item._id === id
      ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  };

  const scrollToShop = () => document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="site-shell">
      <div className="announcement">COMPLIMENTARY DELIVERY ON ORDERS OVER RS. 8,000 <span>—</span> MADE TO BE KEPT</div>
      <header className="header">
        <button className="icon-btn mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Open menu"><Menu size={20}/></button>
        <nav className={`nav-left ${mobileOpen ? "nav-open" : ""}`}>
          <a href="#collection" onClick={() => setMobileOpen(false)}>SHOP</a>
          <a href="#story" onClick={() => setMobileOpen(false)}>OUR STORY</a>
          <a href="#footer" onClick={() => setMobileOpen(false)}>CONTACT</a>
        </nav>
        <a className="wordmark" href="#">HAMID<span>.</span><small>EST. 2026</small></a>
        <div className="header-actions">
          <label className="search-box"><Search size={16}/><input value={search} onChange={(e) => {setSearch(e.target.value); scrollToShop();}} placeholder="Search pieces"/></label>
          <button className="bag-button" onClick={() => setCartOpen(true)}><ShoppingBag size={18}/><span>BAG</span><b>{cartCount}</b></button>
        </div>
      </header>

      <main>
        <section className="hero">
          <img className="hero-image" src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90" onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=2200&q=90"; }} alt="Editorial fashion collection"/>
          <div className="hero-shade"/>
          <div className="hero-content">
            <p className="eyebrow light"><span/> THE NEW SEASON / 001</p>
            <h1>Quietly<br/><em>exceptional.</em></h1>
            <p className="hero-copy">A considered wardrobe. Elevated essentials.<br/>A little less, but a whole lot better.</p>
            <button className="light-cta" onClick={scrollToShop}>DISCOVER THE COLLECTION <ArrowUpRight size={16}/></button>
          </div>
          <div className="hero-index">01 / 03 <span>—</span> NEW COLLECTION</div>
          <div className="hero-vertical">HAMID / CONSIDERED STYLE</div>
        </section>

        <section className="intro-strip" id="story">
          <p>DESIGNED FOR EVERYDAY, <em>REMEMBERED ALWAYS.</em></p>
          <span>Thoughtful pieces. Timeless perspective.</span>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-top">
            <div><p className="eyebrow"><span/> THE EDIT</p><h2>Selected <em>for you.</em></h2></div>
            <p className="section-note">Discover pieces chosen to move<br/>with you, season after season.</p>
          </div>

          <div className="collection-toolbar">
            <div className="category-tabs">
              {categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <label className="sort-select"><SlidersHorizontal size={15}/><select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Latest arrivals</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="name">Name</option>
            </select><ChevronDown size={14}/></label>
          </div>

          {loading ? <div className="state-panel"><div className="loader"/><p>Curating the collection…</p></div> :
            error ? <div className="state-panel error-panel"><Sparkles size={22}/><h3>Your store is almost ready.</h3><p>{error}</p><button className="dark-cta" onClick={loadProducts}>TRY AGAIN <ArrowRight size={15}/></button></div> :
            visibleProducts.length === 0 ? <div className="state-panel"><h3>No pieces found.</h3><p>Try another search or category.</p><button className="text-link" onClick={() => {setSearch("");setCategory("All");}}>CLEAR FILTERS</button></div> :
            <div className="product-grid">
              {visibleProducts.map((product, index) => <article className="product-card" key={product._id}>
                <button className="product-image-wrap" onClick={() => setSelected(product)} aria-label={`View ${product.name}`}>
                  <img src={product.image || fallbackImage} alt={product.name} loading={index > 3 ? "lazy" : "eager"} onError={(e) => {e.currentTarget.src = fallbackImage;}}/>
                  <span className="image-count">{String(index + 1).padStart(2, "0")}</span>
                  {Number(product.stock) <= 0 && <span className="sold-out">SOLD OUT</span>}
                  <span className="quick-view">QUICK VIEW <ArrowUpRight size={14}/></span>
                </button>
                <div className="product-info">
                  <div><p className="product-category">{product.brand || product.category}</p><h3>{product.name}</h3></div>
                  <strong>{money(product.price)}</strong>
                </div>
                <button className="add-link" disabled={Number(product.stock) <= 0} onClick={() => addToCart(product)}>{Number(product.stock) <= 0 ? "CURRENTLY UNAVAILABLE" : "ADD TO BAG"} <Plus size={14}/></button>
              </article>)}
            </div>
          }
          <div className="collection-bottom"><span>SHOWING {visibleProducts.length} / {products.length} PIECES</span><span>MADE FOR YOUR EVERYDAY <ArrowDown size={14}/></span></div>
        </section>

        <section className="manifesto">
          <div className="manifesto-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Minimal fashion editorial"/></div>
          <div className="manifesto-copy"><p className="eyebrow light"><span/> THE HAMID POINT OF VIEW</p><h2>Style is not<br/>about more.<br/><em>It's about meaning.</em></h2><p>We believe in pieces that feel right today and still feel right tomorrow. A thoughtful edit, made for the way you live.</p><a href="#collection">EXPLORE THE EDIT <ArrowUpRight size={15}/></a></div>
        </section>

        <section className="values">
          <div><span>01</span><h3>CONSIDERED DESIGN</h3><p>Less noise. More intention.</p></div>
          <div><span>02</span><h3>EVERYDAY ELEVATION</h3><p>Pieces that work hard and look effortless.</p></div>
          <div><span>03</span><h3>PERSONAL STYLE</h3><p>Your wardrobe, your point of view.</p></div>
        </section>
      </main>

      <footer id="footer">
        <div className="footer-main"><div><a className="footer-logo" href="#">HAMID<span>.</span></a><p>Considered style for<br/>the everyday.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#collection">Shop all</a><a href="#story">Our story</a></div><div><b>NEED HELP?</b><a href="mailto:hello@hamid.store">Contact us</a><a href="#footer">Shipping information</a></div></div><div className="newsletter"><b>NOTES FROM HAMID</b><p>New arrivals, considered edits<br/>and occasional good things.</p><form onSubmit={(e) => {e.preventDefault(); setNotice("Thank you for your interest"); window.setTimeout(() => setNotice(""), 2200);}}><input type="email" required placeholder="Your email address"/><button aria-label="Subscribe"><ArrowRight size={18}/></button></form></div></div>
        <div className="footer-bottom"><span>© 2026 HAMID. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION.</span><a href="#">BACK TO TOP ↑</a></div>
      </footer>

      {notice && <div className="toast"><Check size={16}/>{notice}</div>}

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)}><X size={20}/></button>
        <div className="modal-image"><img src={selected.image || fallbackImage} alt={selected.name} onError={(e) => {e.currentTarget.src = fallbackImage;}}/></div>
        <div className="modal-details"><p className="eyebrow"><span/> {selected.brand || selected.category}</p><h2>{selected.name}</h2><strong className="modal-price">{money(selected.price)}</strong><p className="modal-description">{selected.description}</p><p className="stock-line">{Number(selected.stock) > 0 ? `${selected.stock} available` : "Currently unavailable"}</p><button className="dark-cta full" disabled={Number(selected.stock) <= 0} onClick={() => {addToCart(selected);setSelected(null);}}>ADD TO BAG <ArrowRight size={16}/></button><small>Prices shown in PKR. Product details are supplied by HAMID.</small></div>
      </div></div>}

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Your bag <em>({cartCount})</em></h2></div><button className="icon-btn" onClick={() => setCartOpen(false)}><X/></button></div>
        {cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={32}/><h3>Your bag is waiting.</h3><p>Find something you'll reach for often.</p><button className="dark-cta" onClick={() => {setCartOpen(false);scrollToShop();}}>EXPLORE THE EDIT <ArrowRight size={15}/></button></div> :
          <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item._id}><img src={item.image || fallbackImage} alt={item.name} onError={(e) => {e.currentTarget.src = fallbackImage;}}/><div className="cart-item-info"><b>{item.name}</b><span>{money(item.price)}</span><div className="quantity"><button onClick={() => changeQuantity(item._id, -1)}><Minus size={13}/></button><span>{item.quantity}</span><button disabled={item.quantity >= Number(item.stock || 99)} onClick={() => changeQuantity(item._id, 1)}><Plus size={13}/></button></div></div><strong>{money(item.price * item.quantity)}</strong></div>)}</div><div className="cart-summary"><div><span>SUBTOTAL</span><b>{money(subtotal)}</b></div><p>Delivery and payment details can be confirmed at checkout.</p><button className="dark-cta full" onClick={() => setNotice("Checkout is not connected yet. Contact the store to place your order.")}>CONTINUE TO CHECKOUT <ArrowRight size={16}/></button></div></>}
      </aside></div>}
    </div>
  );
}

export default App;