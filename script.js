// Firebase SDKs (Include in HTML or use a bundler if using modules)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA9HdLV2nyTWuI2RZWvjJLvd2dxtm1ra78",
  authDomain: "redmart-herbal.firebaseapp.com",
  projectId: "redmart-herbal",
  storageBucket: "redmart-herbal.appspot.com",
  messagingSenderId: "230886780652",
  appId: "1:230886780652:web:4214baadd12a52b905bfc9",
  measurementId: "G-D4YSTFZCME"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

// Form handler function
async function handleOrder(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const product = document.getElementById("product").value;
  const amount = parseInt(document.getElementById("amount").value);

  if (!name || !phone || !address || !product || !amount) {
    alert("Please fill all the fields.");
    return;
  }

  try {
    // Save order to Firestore
    await addDoc(collection(db, "orders"), {
      name,
      phone,
      address,
      product,
      amount,
      time,
      date,
      timestamp: new Date()
    });

    // Log purchase event in Analytics
    logEvent(analytics, "purchase", {
      item_name: product,
      value: amount,
      currency: "INR"
    });

    alert("✅ Order submitted successfully!");
  } catch (error) {
    console.error("❌ Error submitting order: ", error);
    alert("There was an error submitting your order.");
  }
}
