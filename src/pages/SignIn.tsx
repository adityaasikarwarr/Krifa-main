import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Loader2, Mail, Lock, ArrowLeft } from "lucide-react";
import { signIn, requestPhoneOtp } from "@/lib/auth-client";
import { toast } from "sonner";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";


interface SignInProps {
  onBack: () => void;
  onSignUp: () => void;
  onSuccess: () => void;
}


const SignIn = ({ onBack, onSignUp, onSuccess }: SignInProps) => {
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  // Phone auth state
  const [usePhone, setUsePhone] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleEmailSignIn = async (values: { email: string; password: string }) => {
    setIsLoading(true);
    setError("");
    try {
      const result = await signIn.email({
        email: values.email,
        password: values.password,
      });
      if (result.error) {
        setError(typeof result.error === "string" ? result.error : "Failed to sign in");
      } else {
        toast.success("Successfully signed in!");
        onSuccess();
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  // Phone OTP flow
  const handleRequestOtp = async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await requestPhoneOtp(phoneNumber);
      if (result.success) {
        setOtpSent(true);
        toast.success("OTP sent to your phone");
      } else {
        setError(result.error || "Failed to send OTP");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneSignIn = async () => {
    setIsLoading(true);
    setError("");
    try {
      const result = await signIn.phone({ phoneNumber, otp });
      if (result.error) {
        setError(typeof result.error === "string" ? result.error : "Failed to sign in");
      } else {
        toast.success("Successfully signed in!");
        onSuccess();
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    toast.error("Google sign-in not available in demo mode");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6 md:mb-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <img src="./favicon.ico" alt="" height={40} width={40} className="md:h-10 md:w-10"/>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-gray-900 text-start">Krifa</h1>
              <p className="text-sm text-gray-600">Smart Farming Solutions</p>
            </div>
          </div>
        </div>

        <Card className="shadow-lg border-0">
          <CardHeader className="text-center pb-4 md:pb-6">
            <CardTitle className="text-xl md:text-2xl font-bold text-gray-900">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Sign in to your Krifa account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 md:space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button 
              onClick={handleGoogleSignIn}
              variant="outline" 
              className="w-full"
              size="lg"
              type="button"
              disabled={isLoading}
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </Button>


            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with {usePhone ? "phone" : "email"}
                </span>
              </div>
            </div>

            <div className="flex justify-center gap-2 mb-2">
              <Button type="button" variant={usePhone ? "secondary" : "outline"} size="sm" onClick={() => setUsePhone(false)} disabled={isLoading}>Email</Button>
              <Button type="button" variant={usePhone ? "outline" : "secondary"} size="sm" onClick={() => setUsePhone(true)} disabled={isLoading}>Phone</Button>
            </div>

            {usePhone ? (
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Phone Number</label>
                  <Input
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    disabled={isLoading || otpSent}
                    className="mt-2"
                  />
                </div>
                {!otpSent ? (
                  <Button type="button" className="w-full bg-green-600 hover:bg-green-700" size="lg" disabled={isLoading || !phoneNumber} onClick={handleRequestOtp}>
                    {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                    Send OTP
                  </Button>
                ) : (
                  <>
                    <div>
                      <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">OTP</label>
                      <Input
                        type="text"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={e => setOtp(e.target.value)}
                        disabled={isLoading}
                        className="mt-2"
                      />
                    </div>
                    <Button type="button" className="w-full bg-green-600 hover:bg-green-700" size="lg" disabled={isLoading || !otp} onClick={handlePhoneSignIn}>
                      {isLoading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : null}
                      Sign In
                    </Button>
                  </>
                )}
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(handleEmailSignIn)}
                  className="space-y-4"
                  autoComplete="on"
                >
                  <FormField
                    control={form.control}
                    name="email"
                    rules={{ required: "Email is required" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="Enter your email"
                              className="pl-10"
                              autoComplete="email"
                              disabled={isLoading}
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    rules={{ required: "Password is required" }}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <FormControl>
                            <Input
                              type="password"
                              placeholder="Enter your password"
                              className="pl-10"
                              autoComplete="current-password"
                              disabled={isLoading}
                              {...field}
                            />
                          </FormControl>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700"
                    size="lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Signing in...
                      </>
                    ) : (
                      "Sign In"
                    )}
                  </Button>
                </form>
              </Form>
            )}

            <div className="text-center">
              <Button 
                variant="link" 
                className="text-sm text-gray-600 hover:text-gray-900"
                type="button"
                disabled={isLoading}
              >
                Forgot your password?
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 md:mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{" "}
            <Button 
              variant="link" 
              onClick={onSignUp}
              className="p-0 h-auto font-semibold text-green-600 hover:text-green-700"
              type="button"
              disabled={isLoading}
            >
              Sign up
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;

