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
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import {
  ShoppingCart,
  Person,
  Restaurant,
  Logout,
  Search,
} from "@mui/icons-material";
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
  const [showSearchResults, setShowSearchResults] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setTotalItems(getTotalItems());
    }
  }, [mounted, getTotalItems]);

  useEffect(() => {
    if (searchValue.trim() === "") {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    const filtered = restaurantData.filter(
      (restaurant) =>
        restaurant.name.toLowerCase().includes(searchValue.toLowerCase())
    );
    setSearchResults(filtered);
    setShowSearchResults(true);
  }, [searchValue]);

  const handleSearchChange = (event) => {
    setSearchValue(event.target.value);
  };

  const handleRestaurantSelect = (restaurant) => {
    setSearchValue("");
    setShowSearchResults(false);
    router.push("/menu");
  };

  const handleSearchFocus = () => {
    if (searchResults.length > 0) {
      setShowSearchResults(true);
    }
  };

  const handleSearchBlur = () => {
    setTimeout(() => setShowSearchResults(false), 200);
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

        <Box sx={{ ml: 4, maxWidth: 300, minWidth: 250, position: "relative" }}>
          <TextField
            placeholder="Search restaurants..."
            variant="outlined"
            size="small"
            value={searchValue}
            onChange={handleSearchChange}
            onFocus={handleSearchFocus}
            onBlur={handleSearchBlur}
            sx={{
              "& .MuiOutlinedInput-root": {
                backgroundColor: "white",
                borderRadius: "25px",
                "& fieldset": {
                  border: "none",
                },
                "&:hover fieldset": {
                  border: "none",
                },
                "&.Mui-focused fieldset": {
                  border: "2px solid #ff6b35",
                },
              },
              "& .MuiInputBase-input": {
                padding: "8px 12px",
                fontSize: "14px",
              },
            }}
            InputProps={{
              startAdornment: <Search sx={{ color: "#666", mr: 1 }} />,
            }}
          />

          {showSearchResults && searchResults.length > 0 && (
            <Paper
              sx={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                mt: 1,
                boxShadow: 3,
                zIndex: 1000,
                maxHeight: 300,
                overflow: "auto",
              }}
            >
              <List>
                {searchResults.map((restaurant) => (
                  <ListItem
                    key={restaurant.id}
                    component="div"
                    onClick={() => handleRestaurantSelect(restaurant)}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "rgba(255, 107, 53, 0.1)",
                      },
                    }}
                  >
                    <ListItemText
                      primary={
                        <div className="grid grid-cols-3 items-center">
                          <span className="font-medium">{restaurant.name}</span>
                          <span className="text-gray-500 ml-1">
                            {restaurant.cuisine}
                          </span>

                          <div className="ml-auto flex items-center">
                            <span className="text-gray-500 mr-1">
                              ⭐ {restaurant.rating}
                            </span>
                          </div>
                        </div>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}
        </Box>

        <Box sx={{ flexGrow: 1 }} />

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
