"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  Container,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import StarIcon from "@mui/icons-material/Star";
import { foodItemsData } from "@/data/dummyData";

const Menu = () => {
  const { addToCart } = useCart();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleAddToCart = (item) => {
    addToCart(item);
    setSnackbarMessage(`{item.name} added to cart!`);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <h1 className="text-2xl font-bold">Menu</h1>

      <Grid container spacing={12} xs={1}>
        {foodItemsData.map((item) => (
          <Grid item xs={12} sm={1} md={4} key={item.id}>
            <div className="flex flex-col w-[300px] h-full bg-white rounded-xl shadow-sm transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="h-[200px] bg-gray-100 flex items-center justify-center text-6xl rounded-t-xl">
                {item.emoji}
              </div>

              <div className="flex flex-col  p-4">
                <h3 className="text-lg font-semibold mb-1">{item.name}</h3>
                <p className="text-sm text-gray-500 mb-1">{item.restaurant}</p>
                <p className="text-sm text-gray-600 mb-2 ">
                  {item.description}
                </p>

                <div className="flex items-center mb-2">
                  {Array.from({ length: Math.round(item.rating) }, (_, i) => (
                    <StarIcon key={i} className="text-yellow-500 text-sm" />
                  ))}
                  <span className="text-sm text-gray-700 ml-2">
                    {item.rating}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-auto">
                  <p className="text-lg font-bold text-blue-600">
                    ₹ {item.price}
                  </p>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium px-4 py-2 rounded-lg transition-colors"
                  >
                    <AddIcon fontSize="small" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </Grid>
        ))}
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          Item Added
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Menu;
