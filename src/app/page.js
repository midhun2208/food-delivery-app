"use client";
import Link from "next/link";
import { Container, Button, Grid, Box, Chip } from "@mui/material";
import { DeliveryDining, Star } from "@mui/icons-material";
import { restaurantData } from "@/data/dummyData";
import Image from "next/image";

const Home = () => {
  const featuredRestaurants = restaurantData;

  const featuredFoods = [
    {
      id: 1,
      name: "Margherita Pizza",
      price: 350,
      restaurant: "Pizza Palace",
      emoji: "🍕",
    },
    {
      id: 2,
      name: "Classic Burger",
      price: 140,
      restaurant: "Burger King",
      emoji: "🍔",
    },
    {
      id: 3,
      name: "California Roll",
      price: 300,
      restaurant: "Sushi Master",
      emoji: "🍣",
    },
    {
      id: 4,
      name: "Chicken Tacos",
      price: 300,
      restaurant: "Taco Fiesta",
      emoji: "🌮",
    },
  ];

  return (
    <div className="min-h-screen">
      <Box
        sx={{
          background: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
          color: "white",
          py: 8,
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg">
          <h1 className="text-4xl sm:text-5xl font-bold mb-2">
            Delicious Food Delivered
          </h1>

          <p className="text-lg sm:text-xl text-black mb-4 opacity-90">
            Order from your favorite restaurants and get it delivered to your
            doorstep
          </p>
          <Box
            sx={{ display: "flex", justifyContent: "center", gap: 2, mb: 4 }}
          >
            <Chip
              icon={<DeliveryDining />}
              label="Fast Delivery"
              sx={{ backgroundColor: "rgba(255,255,255,0.2)", color: "white" }}
            />
            <Chip
              icon={<Star />}
              label="Top Rated"
              sx={{ backgroundColor: "rgba(255,255,255,0.2)", color: "white" }}
            />
          </Box>
          <Link href="/menu">
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "white",
                color: "#ff6b35",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.9)",
                },
              }}
            >
              Order Now
            </Button>
          </Link>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <h1 className="text-2xl mb-3 font-bold">Top Restaurants</h1>
        <Grid container spacing={12}>
          {featuredRestaurants.map((restaurant) => (
            <Grid item xs={12} sm={3} md={3} key={restaurant.id}>
              <Link href="/menu" className="no-underline">
                <div className="w-[300px] h-full shadow cursor-pointer transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg rounded-xl  bg-white">
                  <div className="">
                    <Image
                      width={300}
                      height={100}
                      src={restaurant.image}
                      alt="rest"
                    />
                  </div>

                  <div className="p-4">
                    <h1 className="text-lg font-semibold mb-2">
                      {restaurant.name}
                    </h1>

                    <div className="flex items-center mb-2 space-x-2">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-sm text-gray-700">
                        {restaurant.rating}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mb-2">
                      {restaurant.deliveryTime}
                    </p>

                    <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                      {restaurant.cuisine}
                    </span>
                  </div>
                </div>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ backgroundColor: "#f8f9fa", py: 6 }}>
        <Container maxWidth="lg">
          <h1 className="text-2xl font-bold">Popular Dishes</h1>
          <Grid container spacing={12}>
            {featuredFoods.map((food) => (
              <Grid item xs={12} sm={3} md={3} key={food.id}>
                <Link href="/menu" className="no-underline">
                  <div className="cursor-pointer w-[300px] shadow h-full transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg rounded-xl bg-white">
                    <div className="h-[150px] bg-gray-100 flex items-center justify-center text-5xl rounded-t-xl">
                      {food.emoji}
                    </div>

                    <div className="p-4">
                      <h3 className="text-lg font-semibold mb-1">
                        {food.name}
                      </h3>
                      <p className="text-sm text-gray-500 mb-1">
                        {food.restaurant}
                      </p>
                      <p className="text-lg font-bold text-blue-600">
                        ₹ {food.price}
                      </p>
                    </div>
                  </div>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </div>
  );
};

export default Home;
