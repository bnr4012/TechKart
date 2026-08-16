import { useState } from "react";
import "./App.css";
import ProductCard from "./components/ProductCard";
import product  from "./data.js"
import products from "./data.js";

function App() {
  
    const [cartItems,setCartItems]=useState([]);
    //array of the productid that are wishlisted
    const [wishList,setwishList]=useState([]);
    const[searchTerm,setsearchTerm]=useState("");
    const[selectedBrand,setselectedBrand]=useState("All");
    const [sortBy,setSortBy]=useState("default");
    const [count,setCount]=useState(0);
    const [dark,setDark]=useState(false);
    const [showWishlistPanel,setShowWishlistPanel]=useState(false);


  function addToCart(products){
    const existingItem = cartItems.find(item=>item.id === products.id);
    //checks if cart item is existeing or not
    if(existingItem){
      setCartItems(cartItems.map(item=>   //array of objects
        item.id === products.id ? {...item,quantity:item.quantity+1}:item
      ))
    }
    else{
      //product is not there
      setCartItems([...cartItems,{...products,quantity:1}])
    }
    setCount(prev => prev + 1);
  }
    const allbrands=[...new Set(products.map(p=>p.brand))];

    //check if cart tems exist


    //number of cartitems

  const cartCount =cartItems.reduce((total,item)=> total+item.quantity,0);
  
  //total product price
  const cartTotal=cartItems.reduce((total,item)=>total+(parsePrice(item.price))*(item.quantity),0);

  //wishlist

  function onToggleWishlist(productId){
    if(wishList.includes(productId)){
      //if already exists remove it
      setwishList(wishList.filter((id=>id!== productId)))

    }
    else{
      //not in the wishlist add it
      setwishList([...wishList,productId])
    }

  }

  // helper to parse price string like "₹79,999" to number
  function parsePrice(priceStr){
    return Number(priceStr.replace(/[₹,]/g,""));
  }

  //filter based on search
  let  filterProducts=products.filter(products =>{

    const matchesSearch = products.name.toLowerCase().includes(searchTerm.toLowerCase()) || products.brand?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === "All" || products.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  }



  );

  // sort the filtered products
  if(sortBy === "price-low-high"){
    filterProducts = [...filterProducts].sort((a,b) => parsePrice(a.price) - parsePrice(b.price));
  } else if(sortBy === "price-high-low"){
    filterProducts = [...filterProducts].sort((a,b) => parsePrice(b.price) - parsePrice(a.price));
  } else if(sortBy === "name-a-z"){
    filterProducts = [...filterProducts].sort((a,b) => a.name.localeCompare(b.name));
  } else if(sortBy === "name-z-a"){
    filterProducts = [...filterProducts].sort((a,b) => b.name.localeCompare(a.name));
  }
    
  
 
  //it is the array
  //duplicates are not allowed means we have to use the set constructor
//we need to use the set consructor
//we neesd to convert the set nto array
//[... spread  operator]
 //actually data is not in the react file ok

  const wishlistedProducts = products.filter(p => wishList.includes(p.id));

  return (




  


  


    <div className={dark ? "dark-theme" : "white-theme"}>
      

      <nav className="navbar">

        <div className="logo">
          <a href="#">TechStore</a>
        </div>

        <div className="nav-links">
          <a href="#">Products</a>
          <a href="#">Deals</a>
          <a href="#">Support</a>
          <a href="#">About</a>
        </div>

        
        <div className="nav-search">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setsearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="nav-buttons">
          <a href="#" className="signin">
            Sign In
          </a>

          <button className="shop-btn">
            Shop Now
          </button>

          <button className="theme-toggle-btn" onClick={()=>setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>

          <div className="wishlist-wrapper" onClick={() => setShowWishlistPanel(!showWishlistPanel)}>
            <span className="wishlist-icon">❤️</span>
            {wishList.length > 0 && <span className="wishlist-badge">{wishList.length}</span>}
          </div>

          
          <div className="cart-wrapper">
            <span className="cart-icon">🛒</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>

          
          {cartTotal > 0 && (
            <span className="cart-total">₹{cartTotal.toLocaleString()}</span>
          )}

          <span><img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJQAAACUCAMAAABC4vDmAAAAY1BMVEX///8AAAD5+flXV1fx8fHq6upPT09MSExgYGCPj49lZWV2dnaxsbHAwMD09PTj4+Pb29srKyuDg4N9fX0KCgpqamo2NjbNzc0bGxuWlpYUFBSdnZ1wcHCjo6MxMTEgICBCQkK2I6HMAAAFdklEQVR4nO1bW5uqMAxELoqoCN5Q11X//6886zEDiRahpV32ofPYr5ehDckklCDw8PDw8PDw8PDw8PDwzn+AR6GSzIVHdstAAAAAElFTkSuQmCC" alt="" />
 </span>
 

      </div>

      </nav>

      {showWishlistPanel && (
        <div className="wishlist-panel">
          <div className="wishlist-panel-header">
            <h3>My Wishlist ({wishList.length})</h3>
            <button className="wishlist-close-btn" onClick={() => setShowWishlistPanel(false)}>✕</button>
          </div>
          {wishlistedProducts.length === 0 ? (
            <p className="wishlist-empty">Your wishlist is empty</p>
          ) : (
            <div className="wishlist-items">
              {wishlistedProducts.map(item => (
                <div key={item.id} className="wishlist-item">
                  <img src={item.image} alt={item.name} className="wishlist-item-img" />
                  <div className="wishlist-item-info">
                    <p className="wishlist-item-name">{item.name}</p>
                    <p className="wishlist-item-price">{item.price}</p>
                  </div>
                  <button className="wishlist-remove-btn" onClick={() => onToggleWishlist(item.id)}>🗑️</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      

      <section className="hero">

        <h1>Tech Starts Here</h1>

        <p>
          Discover cutting-edge gadgets, premium electronics,
          gaming accessories, and smart devices designed for
          modern lifestyles.
        </p>

        <button className="hero-btn">
          Explore Collection
        </button>

      </section>

      

      <section className="new-arrivals">

        <h2>New Arrivals 2026</h2>

        <p>
          Explore the newest collection of innovative tech
          products built for speed, productivity, entertainment,
          and everyday convenience.
        </p>

      </section>

      

      <section className="stats">

        <div>
          <h2>50K+</h2>
          <p>Happy Customers</p>
        </div>

        <div>
          <h2>200+</h2>
          <p>Products</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </section>

      

      <section className="best-sellers">

        <h2>Best Sellers</h2>

        <p>
          Shop our most popular products trusted by thousands
          of customers worldwide.
        </p>

      </section>

      

      <section className="favorite">

        <h2>Customer Favorites ❤️</h2>

        <p>
          These products are loved for their quality,
          performance, and reliability.
        </p>

      </section>

      <section className="filter-section">
        <div className="filter-controls">
          <div className="filter-sort">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="default">Sort By</option>
              <option value="price-low-high">Price: Low → High</option>
              <option value="price-high-low">Price: High → Low</option>
              <option value="name-a-z">Name: A → Z</option>
              <option value="name-z-a">Name: Z → A</option>
            </select>
          </div>

          <div className="filter-brand">
            <select
              value={selectedBrand}
              onChange={(e) => setselectedBrand(e.target.value)}
              className="brand-select"
            >
              <option value="All">All Brands</option>
              {allbrands.filter(Boolean).map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      

        <section className="products-grid">
       {
         filterProducts.map((data) => (
          <ProductCard 
          key={data.id}
          id={data.id}
           image={data.image}
          name={data.name}
          price={data.price}
          discount={data.discount}
          isWishlisted={wishList.includes(data.id)}
          ratings={data.ratings}
          onAddToCart={() => addToCart(data)}
          onToggleWishlist={() => onToggleWishlist(data.id)}
          //no semicolon store in the variable
           />//it is js everything in {}
        ))
       }


      
{/* 
        <ProductCard
          image="https://picsum.photos/300?2"
          name="Wireless Headphones"
          price="₹4,999"
          discount="15% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?3"
          name="Smart Watch"
          price="₹8,999"
          discount="10% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?4"
          name="Bluetooth Speaker"
          price="₹2,999"
          discount="25% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?5"
          name="Mechanical Keyboard"
          price="₹3,499"
          discount="12% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?6"
          name="Gaming Mouse"
          price="₹1,999"
          discount="18% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?7"
          name="4K Monitor"
          price="₹24,999"
          discount="22% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?8"
          name="Web Camera"
          price="₹2,499"
          discount="8% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?9"
          name="USB Hub"
          price="₹999"
          discount="5% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?10"
          name="Portable SSD"
          price="₹6,999"
          discount="14% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?11"
          name="Power Bank"
          price="₹1,499"
          discount="10% OFF"
        />

        <ProductCard
          image="https://picsum.photos/300?12"
          name="Gaming Chair"
          price="₹9,999"
          discount="30% OFF"
        /> */}

      </section>
    </div>
  );
}

export default App;



