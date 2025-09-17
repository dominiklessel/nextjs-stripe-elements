import { stripe } from "@/lib/stripe";
import CheckoutForm from "./components/checkout-form";

export default async function Home() {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: 1000,
    currency: "usd",
    payment_method_types: ["card"],
  });

  const clientSecret = paymentIntent.client_secret as string;

  return (
    <main className="flex justify-center items-center h-screen">
      <CheckoutForm clientSecret={clientSecret} />
    </main>
  );
}
