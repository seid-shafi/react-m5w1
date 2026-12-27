import { useEffect } from "react";

export default function CheckoutPage() {
  useEffect(() => {
    document.title = "Checkout | My Blog";
  }, []);

  return <h1>Checkout</h1>;
}