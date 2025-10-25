"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Box,
  Button,
  TextField,
  Paper,
  Divider,
  Alert,
  Snackbar,
  CircularProgress,
} from "@mui/material";
import {
  ArrowBack,
  CheckCircle,
  CreditCard,
  LocationOn,
  Person,
} from "@mui/icons-material";
import Link from "next/link";

const Checkout = () => {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    deliveryInstructions: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value,
    });
    if (errors[field]) {
      setErrors({
        ...errors,
        [field]: "",
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.zipCode.trim()) newErrors.zipCode = "ZIP code is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePlaceOrder = async () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsProcessing(false);
    setOrderPlaced(true);
    clearCart();
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ textAlign: "center", py: 8 }}>
          <h5 className="text-[20px] font-bold">Your cart is empty</h5>
          <h5 className="text-[16px] mb-3">
            Add some items to your cart before checking out.
          </h5>
          <Link href="/menu">
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "#ff6b35",
                "&:hover": {
                  backgroundColor: "#e55a2b",
                },
              }}
            >
              Browse Menu
            </Button>
          </Link>
        </Box>
      </Container>
    );
  }

  if (orderPlaced) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ textAlign: "center", py: 8 }}>
          <CheckCircle sx={{ fontSize: 80, color: "success.main", mb: 2 }} />
          <h4 className="text-[20px] font-bold">Order Placed Successfully!</h4>
          <h4 className="mb-4 text-[20px]">
            Your order has been confirmed and will be delivered soon.
          </h4>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
            <Link href="/menu">
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "#ff6b35",
                  "&:hover": {
                    backgroundColor: "#e55a2b",
                  },
                }}
              >
                Order More
              </Button>
            </Link>
            <Link href="/">
              <Button variant="outlined" size="large">
                Go Home
              </Button>
            </Link>
          </Box>
        </Box>
      </Container>
    );
  }

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 25 ? 0 : 2.99;
  const total = subtotal + deliveryFee;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
        <Link href="/cart">
          <Button startIcon={<ArrowBack />} sx={{ mr: 2 }}>
            Back to Cart
          </Button>
        </Link>
        <h1 className="text-[24px] font-bold">Checkout</h1>
      </Box>

      <Grid container spacing={12}>
        <div className="w-full">
          <Card sx={{ width: "100%" }}>
            <CardContent>
              <div className="text-lg font-bold flex items-center mb-3">
                Delivery Information
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                <TextField
                  fullWidth
                  label="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange("firstName")}
                  error={!!errors.firstName}
                  helperText={errors.firstName}
                  required
                />

                <TextField
                  fullWidth
                  label="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange("lastName")}
                  error={!!errors.lastName}
                  helperText={errors.lastName}
                  required
                />

                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange("email")}
                  error={!!errors.email}
                  helperText={errors.email}
                  required
                />

                <TextField
                  fullWidth
                  label="Phone Number"
                  type=""
                  value={formData.phone}
                  onChange={handleInputChange("phone")}
                  error={!!errors.phone}
                  helperText={errors.phone}
                  required
                />

                <TextField
                  fullWidth
                  label="Address"
                  value={formData.address}
                  onChange={handleInputChange("address")}
                  error={!!errors.address}
                  helperText={errors.address}
                  required
                />

                <TextField
                  fullWidth
                  label="City"
                  value={formData.city}
                  onChange={handleInputChange("city")}
                  error={!!errors.city}
                  helperText={errors.city}
                  required
                />

                <TextField
                  fullWidth
                  label="ZIP Code"
                  type=""
                  value={formData.zipCode}
                  onChange={handleInputChange("zipCode")}
                  error={!!errors.zipCode}
                  helperText={errors.zipCode}
                  required
                />

                <TextField
                  fullWidth
                  label="Delivery Instructions (Optional)"
                  multiline
                  rows={3}
                  value={formData.deliveryInstructions}
                  onChange={handleInputChange("deliveryInstructions")}
                  placeholder="Any special instructions for delivery..."
                />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="sm:w-full">
          <Paper sx={{ p: 3, position: "sticky", top: 20, width: "400px" }}>
            <div className="text-xl font-bold mb-2">Order Summary</div>
            <Divider sx={{ my: 2 }} />

            <Box sx={{ mb: 2, maxHeight: 300, overflow: "auto" }}>
              {cartItems.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <p className="text-sm text-gray-700">
                    {item.name} x {item.quantity}
                  </p>
                  <p className="text-sm text-gray-700">
                    ₹ {(item.price * item.quantity).toFixed(2)}
                  </p>
                </Box>
              ))}
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}
            >
              <h4 className="text-lg font-semibold">Total</h4>
              <h4 className="text-lg font-semibold">₹ {total.toFixed(2)}</h4>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handlePlaceOrder}
              disabled={isProcessing}
              sx={{
                backgroundColor: "#ff6b35",
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#e55a2b",
                },
              }}
            >
              {isProcessing ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CircularProgress size={20} color="inherit" />
                  Processing...
                </Box>
              ) : (
                "Place Order"
              )}
            </Button>
          </Paper>
        </div>
      </Grid>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          Order placed successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Checkout;

