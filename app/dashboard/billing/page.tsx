"use client"
import { useUser } from "@clerk/nextjs";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { UserSubscription } from "@/utils/schema";
import moment from "moment";
import { db } from '@/utils/db'
import { eq } from "drizzle-orm";

const useRazorpay = () => {
  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setLoaded(true);
    script.onerror = () => console.error("Razorpay script failed to load");
    document.body.appendChild(script);
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return { loaded, mounted };
};

const plans = [
  {
    name: "Free",
    price: 0,
    features: [
      "10,000 Words/Month",
      "50+ Content Templates",
      "Unlimited Download & Copy",
      "1 Month of History",
    ],
    isActive: true,
  },
  {
    name: "Monthly",
    price: 9.99,
    features: [
      "1,00,000 Words/Month",
      "50+ Template Access",
      "Unlimited Download & Copy",
      "1 Year of History",
    ],
    isActive: false,
  },
];

function Billing() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const { loaded: razorpayLoaded, mounted } = useRazorpay();
   const [isSubscribed, setIsSubscribed] = useState(false); 
    useEffect(() => {
    if (user) checkSubscription();
  }, [user]);

  const checkSubscription = async () => {
    const result = await db
      .select()
      .from(UserSubscription)
      .where(eq(UserSubscription.email, 
        user?.primaryEmailAddress?.emailAddress ?? ""
      ));
    
    console.log("Subscription result:", result); // ← verify data exists
    if (result.length > 0 && result[0].active) {
      setIsSubscribed(true);
    }
  };
  // ← moved outside handlePayment so it's accessible
  const SaveSubscription = async (paymentId: string) => {
    const result = await db.insert(UserSubscription).values({
      email: user?.primaryEmailAddress?.emailAddress,
      userName: user?.fullName,
      active: true,
      paymentId: paymentId,
      joinDate: moment().format("DD/MM/YYYY"),
    });
    console.log("Subscription saved:", result);
  }

  const handlePayment = async () => {
    if (!razorpayLoaded) {
      alert("Payment system still loading, please try again.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 50000 }), // ← ₹500 in paise, was 999 which is too low
      });

      const text = await response.text();
      const order = JSON.parse(text);
      console.log("Order:", order); // ← verify order.id exists

      if (!order.id) {
        console.error("No order ID:", order);
        alert("Failed to create order. Please try again.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "AI Content Generator",
        description: "Monthly Membership",
        order_id: order.id,
        prefill: {
          name: user?.fullName,
          email: user?.primaryEmailAddress?.emailAddress,
        },
        theme: { color: "#7C3AED" },
        // ← removed config block, was causing issues in test mode
        handler: async (response: any) => {
          const verify = await fetch("/api/razorpay/verify-payment", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              userEmail: user?.primaryEmailAddress?.emailAddress,
            }),
          });

          const result = await verify.json();
          if (result.success) {
            await SaveSubscription(response.razorpay_payment_id); // ← await it
            alert("Payment successful! Plan upgraded.");
            window.location.reload();
          } else {
            alert("Payment verification failed.");
          }
        },
      };

      // @ts-ignore
      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null; // ← prevents hydration mismatch entirely

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-4xl mx-auto py-16 px-4">
        <h2 className="text-4xl font-bold text-center mb-10">
          Upgrade With Monthly Plan
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md flex flex-col items-center"
            >
              <h3 className="text-xl font-semibold mb-4">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-bold">{plan.price}$</span>
                <span className="text-gray-500 ml-1">/month</span>
              </div>
              <ul className="w-full space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-600">
                    <Check className="text-purple-600 w-4 h-4" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.isActive ? (
                <Button className="w-full bg-gray-700 hover:bg-gray-800 rounded-full" disabled>
                  {isSubscribed ? "Free Plan" : "Currently Active Plan"} 
                </Button>
              ) : (
                isSubscribed ? (
        <Button className="w-full bg-purple-600 text-white rounded-full" disabled>
           Currently Active Plan  
        </Button>
      ) : (
        <Button
          className="w-full rounded-full border-2 border-purple-600 bg-white text-purple-600 hover:bg-purple-50"
          onClick={handlePayment}
          disabled={loading || !razorpayLoaded}
        >
          {loading ? "Processing..." : "Get Started"}
        </Button>
      ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Billing;