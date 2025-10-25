"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import {
	Container,
	Grid,
	Card,
	CardContent,
	CardMedia,
	Box,
	Button,
	IconButton,
	Divider,
	Paper,
	Snackbar,
	Alert,
} from "@mui/material";
import {
	Add,
	Remove,
	Delete,
	ShoppingCart,
	ArrowBack,
} from "@mui/icons-material";
import Link from "next/link";
import { useState } from "react";

const Cart = () => {
	const { user } = useAuth();
	const {
		cartItems,
		updateQuantity,
		removeFromCart,
		getTotalPrice,
		getTotalItems,
	} = useCart();
	const router = useRouter();
	const [snackbarOpen, setSnackbarOpen] = useState(false);
	const handleQuantityChange = (itemId, newQuantity) => {
		updateQuantity(itemId, newQuantity);
	};

	const handleRemoveItem = (itemId) => {
		removeFromCart(itemId);
	};
	const handleCloseSnackbar = () => {
		setSnackbarOpen(false);
	};
	const handleCheckout = () => {
		if (user?.id) {
			router.push("/checkout");
		} else {
			setSnackbarOpen(true);
			localStorage.setItem("path", "/checkout");
			//   setTimeout(() => {
			//     router.push("/auth");
			//     localStorage.setItem("path", "/checkout");
			//   }, 2000);
		}
	};

	if (cartItems.length === 0) {
		return (
			<Container maxWidth="lg" sx={{ py: 4 }}>
				<Box sx={{ textAlign: "center", py: 8 }}>
					<ShoppingCart sx={{ fontSize: 80, color: "text.secondary", mb: 2 }} />
					<h1 className="text-2xl font-bold">Your cart is empty</h1>
					<h1 className="text-xl my-4">
						Add some delicious food items to get started!
					</h1>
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

	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			<Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
				<Link href="/menu">
					<IconButton sx={{ mr: 2 }}>
						<ArrowBack />
					</IconButton>
				</Link>
				<h4 className="font-bold text-[20px]">
					Shopping Cart ({getTotalItems()} items)
				</h4>
			</Box>

			<Grid container spacing={3}>
				<Grid item xs={12} md={8}>
					{cartItems.map((item) => (
						<Card key={item.id} sx={{ mb: 2 }}>
							<CardContent>
								<Grid container spacing={2} alignItems="center">
									<Grid item xs={3} sm={2}>
										<CardMedia
											component="div"
											sx={{
												height: 80,
												backgroundColor: "#f5f5f5",
												display: "flex",
												alignItems: "center",
												justifyContent: "center",
												fontSize: "2rem",
												borderRadius: 1,
											}}
										>
											{item.emoji || "🍕"}
										</CardMedia>
									</Grid>

									<Grid item xs={9} sm={10}>
										<Box
											sx={{
												display: "flex",
												justifyContent: "space-between",
												alignItems: "flex-start",
											}}
										>
											<Box sx={{ flexGrow: 1 }}>
												<h3 className="text-lg font-semibold">{item.name}</h3>
												<p className="text-sm text-gray-500">
													{item.restaurant || "Restaurant Name"}
												</p>
												<h4 className="text-blue-600 font-bold mt-1">
													₹ {item.price}
												</h4>
											</Box>

											<Box
												sx={{ display: "flex", alignItems: "center", gap: 1 }}
											>
												<IconButton
													size="small"
													onClick={() =>
														handleQuantityChange(item.id, item.quantity - 1)
													}
													disabled={item.quantity <= 1}
												>
													<Remove />
												</IconButton>

												<p className="text-lg font-medium text-center ">
													{item.quantity}
												</p>

												<IconButton
													size="small"
													onClick={() =>
														handleQuantityChange(item.id, item.quantity + 1)
													}
												>
													<Add />
												</IconButton>

												<IconButton
													size="small"
													onClick={() => handleRemoveItem(item.id)}
													color="error"
												>
													<Delete />
												</IconButton>
											</Box>
										</Box>
									</Grid>
								</Grid>
							</CardContent>
						</Card>
					))}
				</Grid>

				<Grid item xs={12} md={4}>
					<Paper sx={{ p: 3, position: "sticky", top: 20 }}>
						<h6 className="text-lg font-bold mb-2">Order Summary</h6>
						<Divider sx={{ my: 2 }} />

						<Box sx={{ mb: 2 }}>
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
							<h5 className="text-xl font-bold">Total</h5>
							<h5 className="text-xl font-bold">₹ {getTotalPrice()}</h5>
						</Box>

						<Button
							fullWidth
							variant="contained"
							size="large"
							onClick={handleCheckout}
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
							Proceed to Checkout
						</Button>
					</Paper>
				</Grid>
			</Grid>
			<Snackbar
				open={snackbarOpen}
				autoHideDuration={3000}
				onClose={handleCloseSnackbar}
				anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
			>
				<Alert
					onClose={handleCloseSnackbar}
					severity="error"
					sx={{ width: "100%" }}
				>
					Login before you checkout
				</Alert>
			</Snackbar>
		</Container>
	);
};

export default Cart;
