import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../context/CartContext";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";

function Navbar() {
  const { cartItems } = useContext(CartContext);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Listen to authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully");
      navigate("/login");
    } catch (error) {
      alert(error.message);
    }
  };

  // Check if admin
  const isAdmin = user?.email === "admin@irza.com";

  return (
    <nav className="navbar">
      <div className="logo">Irza Boutique</div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        {user && <Link to="/my-orders">My Orders</Link>}

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>

        {/* Admin link */}
        {isAdmin && <Link to="/admin">Admin Panel</Link>}

        {user ? (
          <>
            <span style={{ marginRight: "10px" }}>
              👤 {user.displayName || user.email.split("@")[0]}
            </span>

            <button onClick={handleLogout} className="button">
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
