import React, { useState } from "react";
import "./SecureCheckout.css";
const SecureCheckout = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError("This field is required");
      return;
    }
    console.log("Checking availability for:", email);
    setError("");
  };
  const steps = [
    { id: 1, title: "Enter Your Details", active: true, completed: true },
    { id: 2, title: "Collection", active: false, completed: false },
    { id: 3, title: "Review and Payment", active: false, completed: false },
  ];

  const progress = 25;

  return (
    <div className="Main_SecureChecout_Container">
      <div className="Process_container">
        <div className="stepper-container">
          <div className="stepper-wrapper">
            {/* Progress Bar */}
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {/* Steps */}
            {steps.map((step, index) => (
              <div key={step.id} className={`step-container step-${index + 1}`}>
                <div
                  className={`step-circle ${
                    step.active ? "step-active" : "step-inactive"
                  }`}
                >
                  {step.id}
                </div>
                <div
                  className={`step-title ${
                    step.active ? "title-active" : "title-inactive"
                  }`}
                >
                  <a href="#">{step.title}</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="Details_wrapper">
        <div className="Enter_details_container">
          <h2 className="Header_securecheckoutnp">1. Enter Your Details</h2>
          <p>
            The information entered below will be used to create your Changi
            Account after checkout. Please note if you create an account here
            before checkout you will NOT be eligible for Changi Rewards points
            for this transaction. To earn points and be eligible for benefits &
            perks (including pre-access to events), please create a Changi
            Account via this link first.
          </p>
          <div className="checkout-container">
            <form autoComplete="off" onSubmit={handleSubmit}>
              {/* Email Input */}
              <div className="form-group">
                <label className="form-label" />
                <input
                  type="text"
                  className={`form-input ${error ? "input-error" : ""}`}
                  name="email"
                  maxLength="100"
                  placeholder="Email Address*"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {error && <p className="error-text">{error}</p>}
              </div>

              {/* Button + Sign In Link */}
              <div className="form-actions">
                <button type="submit" className="checkout_btn">
                  CHECK AVAILABILITY
                </button>
                <p className="signin-text">
                  Have you already registered? Please{" "}
                  <a href="#" className="signin-link">
                    Sign In
                    <svg
                      className="w-4 h-4 text-gray-600"
                      viewBox="0 0 50 50"
                      style={{
                        width: "16px",
                        height: "16px",
                        color: "#6B2369",
                      }}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <polygon
                          id="arrow-path"
                          points="22 1.954 4.024 20.14 21.763 38.086 19.832 40 0 20.14 20.108 0"
                        />
                      </defs>
                      <g fill="currentColor" fillRule="evenodd">
                        <g transform="translate(14 5)">
                          <mask id="arrow-mask">
                            <use xlinkHref="#arrow-path" />
                          </mask>
                          <use
                            transform="matrix(-1 0 0 1 22 0)"
                            xlinkHref="#arrow-path"
                          />
                        </g>
                      </g>
                    </svg>
                  </a>
                </p>
              </div>
            </form>
          </div>
        </div>
        <div className="Main_Order_summary_container">
          <div className="Ordersummary_wrapper">
            <div className="Order_summary_securecheckout">
              <span className="summary_header">Order Summary</span>
              <div style={{ padding: " 20px 0px 0px" }}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div style={{ fontSize: "14px" }}>Subtotal(1 item(s))</div>
                  <div>
                    <strong>$1,559.20 </strong>
                  </div>
                </div>
                <div class="promo-box">
                  <input
                    type="text"
                    class="promo-input"
                    placeholder="Enter Promo Code"
                    data-selenium-id="Promo-Code"
                    data-test-id="promo_code:code"
                  />
                  <button
                    type="button"
                    class="promo-apply"
                    data-selenium-id="Promo-Apply"
                    data-test-id="promo_code:submit"
                  >
                    Apply
                  </button>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    margin: "20px 0px 0px",
                    padding: "16px 0px",
                    borderTop: "1px solid #c5c4c4ff",
                  }}
                >
                  <div style={{ fontSize: "12px" }}>Net Total</div>
                  <div style={{ fontSize: "12px" }}>
                    <strong>$1,559.20 </strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="securecheckout_Amount">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: "Utopia, serif",
                    fontSize: "16px",
                  }}
                >
                  Amount Payable
                </div>
                <div>
                  <strong
                    style={{
                      fontSize: "14.08px",
                    }}
                  >
                    $1,559.20{" "}
                  </strong>
                </div>
              </div>
            </div>
            <div className="securecheckout_EarnPoints">
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ fontSize: "12px" }}>
                  Estimated Earned Changi Rewards Points
                </div>
                <div style={{ fontSize: "12px", color: "#6B2369" }}>
                  <strong>+1550 Points </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecureCheckout;
