import { auth } from "@/lib/auth";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const { phoneNumber, otp, name, action } = req.body;
    // Request OTP
    if (action === "request-otp" && phoneNumber) {
      // Proxy to better-auth handler with correct body
      const request = new Request("http://localhost/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "phone", action: "requestOtp", phoneNumber }),
      });
      const response = await auth.handler(request);
      const data = await response.json();
      if (response.ok) {
        res.json({ success: true, ...data });
      } else {
        res.status(400).json({ success: false, ...data });
      }
      return;
    }
    // Sign in with phone + OTP
    if (action === "sign-in" && phoneNumber && otp) {
      const request = new Request("http://localhost/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "phone", action: "signIn", phoneNumber, otp }),
      });
      const response = await auth.handler(request);
      const data = await response.json();
      if (response.ok) {
        res.json({ success: true, ...data });
      } else {
        res.status(400).json({ success: false, ...data });
      }
      return;
    }
    // Sign up with phone + OTP
    if (action === "sign-up" && phoneNumber && otp && name) {
      const request = new Request("http://localhost/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "phone", action: "signUp", phoneNumber, otp, name }),
      });
      const response = await auth.handler(request);
      const data = await response.json();
      if (response.ok) {
        res.json({ success: true, ...data });
      } else {
        res.status(400).json({ success: false, ...data });
      }
      return;
    }
  }
  res.status(404).json({ success: false, error: "Not found" });
}
