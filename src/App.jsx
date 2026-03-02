import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Landing_page from "./landingpage";
import CheckoutPage from "./pages/Checkout";
import SuccessPage from "./pages/SuccessPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import ReturnPolicy from "./pages/ReturnPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import FixedFooter from "./pages/FixedFooter";
import PaymentPolicy from "./pages/PaymentPolicy";
import CookiePolicy from "./pages/CookiePolicy";
import RecentPurchasePopup from "./pages/RecentPurchasePopup";
import CenterOfferPopup from "./pages/CenterOffPopup";
const App = () => {
  return (
      <Routes>
        {/* Default route */}
        <Route path="/books/tws/" element={
          <div>
            <RecentPurchasePopup />
      <CenterOfferPopup />
          <Landing_page />
          <FixedFooter />
          </div>
          } />
        <Route path="/books/tws/checkout" element={<CheckoutPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/books/tws/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/books/tws/terms" element={<TermsAndConditions />} />
        <Route path="/books/tws/return-policy" element={<ReturnPolicy />} />
                <Route path="/books/tws/payment-policy" element={<PaymentPolicy />} />
        <Route path='/books/tws/cookie-policy' element={<CookiePolicy/>}/>

        <Route
          path="/books/tws/shipping-policy"
          element={<ShippingPolicy />}
        />
      </Routes>
  );
};

export default App;
