"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Box,
  TextField,
  Autocomplete,
  Paper,
  Typography,
} from "@mui/material";
import { ShoppingCart, Person, Restaurant, Logout, Search } from "@mui/icons-material";
import { restaurantData } from "@/data/dummyData";

const Header = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const router = useRouter();

  const [anchorEl, setAnchorEl] = useState(null);
  const [totalItems, setTotalItems] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setTotalItems(getTotalItems());
    }
  }, [mounted, getTotalItems]);

  // Search functionality
  useEffect(() => {
    if (searchValue.trim() === "") {
      setSearchResults([]);
      return;
    }

    const filtered = restaurantData.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      restaurant.cuisine.toLowerCase().includes(searchValue.toLowerCase())
    );
    setSearchResults(filtered);
  }, [searchValue]);

  const handleSearchChange = (event, newValue) => {
    setSearchValue(newValue || "");
  };

  const handleRestaurantSelect = (restaurant) => {
    if (restaurant) {
      setSearchValue(restaurant.name);
      setSearchResults([]);
      // Navigate to menu page with restaurant filter (you can implement this later)
      router.push("/menu");
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    handleMenuClose();
    router.push("/");
  };

  if (!mounted) {
    return (
      <AppBar position="sticky" sx={{ backgroundColor: "#ff6b35" }}>
        <Toolbar>
          <h6 className="text-lg font-bold text-white">FoodHub</h6>
        </Toolbar>
      </AppBar>
    );
  }

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#ff6b35" }}>
      <Toolbar>
        <Link href="/" className="flex items-center text-white no-underline">
          <Restaurant sx={{ mr: 1 }} />
          <div className="text-lg font-bold ">FoodHub</div>
        </Link>

        <Box sx={{ flexGrow: 1, mx: 4 }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Link href="/menu">
            <Button color="inherit" sx={{ textTransform: "none" }}>
              Menu
            </Button>
          </Link>

          <Link href="/cart">
            <IconButton color="inherit">
              <Badge badgeContent={totalItems} color="secondary">
                <ShoppingCart />
              </Badge>
            </IconButton>
          </Link>

          {user ? (
            <>
              <IconButton
                color="inherit"
                onClick={handleMenuOpen}
                aria-label="account menu"
              >
                <Person />
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                <MenuItem disabled>
                  <span className="text-[18px] text-black">
                    Welcome,{" "}
                    <span className="font-bold capitalize">{user.name}</span>
                  </span>
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <Logout sx={{ mr: 1 }} />
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <Link href="/auth">
              <Button
                color="inherit"
                variant="outlined"
                sx={{ textTransform: "none" }}
              >
                Login
              </Button>
            </Link>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

