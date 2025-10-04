import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Leaf,
  BarChart3,
  Package,
  TestTube,
  Brain,
  Users,
  TrendingUp,
  Shield,
  ArrowRight,
  CheckCircle,
  Star,
  Target,
  Smartphone,
  Cloud,
  Award,
  Globe,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Facebook,
  Twitter,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Zap,
  Rocket
} from "lucide-react";

const Landing = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  // Company logos for trust section
  const companyLogos = [
    { name: "Hill Valley", logo: "HV" },
    { name: "TreeHouse", logo: "TH" },
    { name: "EcoHouse", logo: "EH" },
    { name: "AgriTech", logo: "AT" },
    { name: "FarmCorp", logo: "FC" },
    { name: "GreenTech", logo: "GT" }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Crop Management",
      description: "Advanced machine learning algorithms analyze your farm data to provide personalized crop management insights and recommendations."
    },
    {
      icon: BarChart3,
      title: "Predictive Analytics",
      description: "Forecast market trends, weather patterns, and crop yields with our comprehensive data analytics platform."
    },
    {
      icon: Cloud,
      title: "Smart Weather Intelligence",
      description: "Hyperlocal weather forecasting and climate insights to optimize your farming decisions and protect your crops."
    },
    {
      icon: Package,
      title: "Digital Marketplace",
      description: "Connect directly with buyers, access fair pricing, and streamline your agricultural supply chain operations."
    },
    {
      icon: TestTube,
      title: "Soil Health Monitoring",
      description: "Real-time soil analysis and personalized fertilization recommendations to maximize soil productivity."
    },
    {
      icon: Zap,
      title: "IoT Device Integration",
      description: "Connect smart sensors for automated irrigation, pest monitoring, and real-time field data collection."
    },
    {
      icon: Shield,
      title: "Crop Insurance & Risk Management",
      description: "AI-powered crop insurance recommendations and risk assessment to protect your agricultural investments."
    },
    {
      icon: Award,
      title: "Government Schemes & Subsidies",
      description: "Stay updated with latest government schemes, subsidies, and agricultural policies relevant to your farm."
    },
    {
      icon: Users,
      title: "Farmer Community",
      description: "Connect with fellow farmers, share experiences, and access collective knowledge for better farming practices."
    },
    {
      icon: TrendingUp,
      title: "Expense Tracking & Budgeting",
      description: "Comprehensive financial management tools to track expenses, plan budgets, and optimize farm profitability."
    },
    {
      icon: Smartphone,
      title: "Mobile-First Experience",
      description: "Access all features on-the-go with our intuitive mobile app designed specifically for farmers."
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Available in multiple Indian languages to ensure accessibility for farmers across different regions."
    }
  ];

  const statistics = [
    { value: "75,000+", label: "Active Farmers" },
    { value: "40%", label: "Average Yield Increase" },
    { value: "₹3.2L", label: "Average Income Boost" },
    { value: "96%", label: "User Satisfaction" },
    { value: "500+", label: "IoT Devices Connected" },
    { value: "25+", label: "States Covered" },
    { value: "15+", label: "Crop Types Supported" },
    { value: "24/7", label: "Expert Support" }
  ];

  const benefits = [
    {
      title: "Increase Farm Productivity",
      description: "Optimize your farming operations with AI-powered insights and recommendations.",
      icon: TrendingUp
    },
    {
      title: "Reduce Crop Losses",
      description: "Early detection of diseases and pests to protect your valuable crops.",
      icon: Shield
    },
    {
      title: "Access Fair Markets",
      description: "Connect directly with buyers and get fair prices for your produce.",
      icon: Target
    },
    {
      title: "Learn Modern Techniques",
      description: "Stay updated with latest farming technologies and sustainable practices.",
      icon: Smartphone
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Punjab",
      crop: "Wheat Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "Krifa's IoT sensors saved my wheat crop from drought. The automated irrigation system reduced my water usage by 40% while increasing yields. The marketplace helped me get 25% better prices for my harvest!"
    },
    {
      name: "Priya Sharma",
      location: "Maharashtra",
      crop: "Cotton Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "The AI pest detection feature is incredible! Krifa identified bollworm infestation 3 weeks before I could see it, saving my entire cotton crop. The crop insurance recommendations also helped me get the right coverage."
    },
    {
      name: "Suresh Patel",
      location: "Gujarat",
      crop: "Vegetable Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "Krifa's marketplace connected me directly with premium buyers in Mumbai. I'm now getting 30% better prices for my tomatoes and cucumbers. The expense tracking helps me manage my farm budget efficiently."
    },
    {
      name: "Meera Singh",
      location: "Uttar Pradesh",
      crop: "Rice Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "The government schemes feature helped me access PM-KISAN benefits and soil health card services easily. Krifa's community forum connected me with other rice farmers for sharing best practices."
    },
    {
      name: "Arun Kumar",
      location: "Karnataka",
      crop: "Coffee Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "Weather intelligence and AI recommendations helped me time my coffee harvest perfectly. The predictive analytics for market prices ensured I sold at peak rates. My income increased by 50%!"
    },
    {
      name: "Lakshmi Devi",
      location: "Tamil Nadu",
      crop: "Banana Farmer",
      image: "/placeholder.svg",
      rating: 5,
      quote: "Krifa's soil health monitoring and fertilization recommendations transformed my banana plantation. The mobile app makes it easy to manage everything from my phone, even in the field."
    }
  ];

  const faqs = [
    {
      question: "How does Krifa help improve my farm productivity?",
      answer: "Krifa uses AI and data analytics to provide personalized recommendations for crop management, pest control, fertilization, and irrigation. Our platform analyzes weather patterns, soil conditions, and crop health to optimize your farming decisions."
    },
    {
      question: "Is Krifa suitable for small-scale farmers?",
      answer: "Absolutely! Krifa is designed for farmers of all scales. Whether you have a small family farm or manage large agricultural operations, our platform scales to meet your needs with affordable pricing plans."
    },
    {
      question: "What crops does Krifa support?",
      answer: "Krifa supports a wide variety of crops including cereals (rice, wheat, maize), cash crops (cotton, sugarcane), vegetables, fruits, and pulses. Our AI models are trained on diverse crop data from across India."
    },
    {
      question: "How accurate are the AI recommendations?",
      answer: "Our AI recommendations have an accuracy rate of over 90%. The system continuously learns from farmer feedback and real-world outcomes, making predictions more accurate over time."
    },
    {
      question: "Can I use Krifa offline?",
      answer: "While some features require internet connectivity for real-time data, Krifa offers offline capabilities for essential functions like crop tracking and basic recommendations through our mobile app."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <img src="/favicon.ico" alt="Krifa Logo" className="h-10 w-10" />
              <span className="text-2xl font-bold text-gray-900">Krifa</span>
              <Leaf className="h-7 w-7 text-green-600" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('features')}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors"
              >
                Features
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors"
              >
                Success Stories
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-600 hover:text-green-600 font-medium transition-colors"
              >
                Contact
              </button>
              <Link to="/auth">
                <Button className="bg-[#40916c] hover:bg-green-700 text-white px-6 py-2 rounded-full font-semibold shadow-md">
                  Get Started
                </Button>
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t border-gray-100 py-4">
              <nav className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection('features')}
                  className="text-left text-gray-600 hover:text-green-600 font-medium transition-colors py-2"
                >
                  Features
                </button>
                <button
                  onClick={() => scrollToSection('testimonials')}
                  className="text-left text-gray-600 hover:text-green-600 font-medium transition-colors py-2"
                >
                  Success Stories
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-left text-gray-600 hover:text-green-600 font-medium transition-colors py-2"
                >
                  Contact
                </button>
                <Link to="/auth" className="pt-2">
                  <Button className="w-full bg-[#40916c] hover:bg-green-700 text-white py-2 rounded-full font-semibold shadow-md">
                    Get Started
                  </Button>
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Smart Farming,
              <br />
              <span className="text-green-600">Smarter Profits</span>
            </h1>
            <div className="text-center mb-6">
              <p className="text-lg font-medium text-green-700 bg-green-50 inline-block px-4 py-2 rounded-full border border-green-200">
                Always Alert, Always Wise
              </p>
            </div>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-8">
              India's most comprehensive agricultural management platform. From IoT-powered crop monitoring to AI-driven market insights,
              Krifa empowers farmers with complete farm management solutions for sustainable and profitable agriculture.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Link to="/auth">
                <Button className="bg-[#40916c] hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold shadow-md text-lg">
                  Start Your Smart Farm Journey
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3 rounded-full font-semibold text-lg">
                <Sparkles className="mr-2 h-5 w-5" />
                Explore Features
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Free</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span>Expert support included</span>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {/* Left column - Large image */}
            <div className="lg:col-span-1">
              <div className="h-96 lg:h-full rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="./hero-1.jpeg"
                  alt="Agricultural landscape"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  style={{ minHeight: "384px", maxHeight: "384px" }} // 96 * 4 = 384px
                />
              </div>
            </div>

            {/* Right column - Grid of smaller images */}
            <div className="lg:col-span-2 grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="h-44 rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="./hero-3.jpeg"
                    alt="Crop management"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="h-44 rounded-3xl overflow-hidden shadow-lg">
                  <img
                    src="./hero-4.jpeg"
                    alt="Farmer working"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="h-96 rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="./hero-2.jpeg"
                  alt="Agricultural fields"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  style={{ minHeight: "384px", maxHeight: "384px" }}
                />
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* Company Logos Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Trusted by Top Companies</h3>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16 opacity-60">
            {companyLogos.map((company, index) => (
              <div key={index} className="flex items-center space-x-2 text-gray-500">
                <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center text-sm font-bold">
                  {company.logo}
                </div>
                <span className="text-lg font-semibold">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              AI-Powered Agricultural Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how Krifa's intelligent platform transforms traditional farming into smart,
              data-driven agriculture for maximum productivity and sustainability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Krifa Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Why Choose <span className="text-green-600">Krifa</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of farmers who have revolutionized their agricultural practices with our cutting-edge technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <TrendingUp className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Increase Productivity by 35%
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our AI-powered insights have helped farmers achieve an average productivity increase of 35% through optimized farming practices.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Shield className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Reduce Crop Loss by 25%
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Early detection of diseases, pests, and environmental risks helps prevent crop losses and protects your investment.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Target className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Get Better Market Prices
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Direct access to buyers and market intelligence helps you sell your produce at the best possible prices.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Brain className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                AI-Powered Recommendations
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Get personalized farming advice based on your specific crop, soil, weather conditions, and historical data.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Smartphone className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Easy to Use Technology
              </h3>
              <p className="text-gray-600 leading-relaxed">
                User-friendly mobile and web applications designed specifically for farmers, with multilingual support.
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-600 group-hover:scale-110 transition-all duration-300">
                <Users className="h-8 w-8 text-green-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Expert Support Network
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Access to agricultural experts, community knowledge sharing, and 24/7 technical support when you need it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Krifa by Numbers
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Real impact across India's agricultural landscape
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-green-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 text-sm lg:text-base">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories from Krifa Farmers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real farmers sharing how Krifa's AI-powered platform has transformed their agricultural practices and boosted their success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-600 mb-4 italic text-sm">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback className="bg-green-100 text-green-600 text-sm">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">
                        {testimonial.name}
                      </div>
                      <div className="text-xs text-gray-500">
                        {testimonial.crop} • {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#40916c]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Farm with AI?
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
              Join 50,000+ farmers who are already using Krifa's AI-powered platform to increase yields,
              reduce costs, and build sustainable agricultural practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/auth">
                <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link media="./demo.mp4" target="_blank" to="./demo.mp4">
                <Button size="lg" variant="outline" className="border-white text-white bg-[#40916c] hover:text-green-600 px-8 py-3 text-lg font-semibold">
                  Watch Demo
                </Button>
              </Link>
            </div>
            <p className="text-sm mt-6 opacity-75">
              AI-powered insights • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-1">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <img src="/favicon.ico" alt="Krifa Logo" className="h-10 w-10" />
                <span className="text-2xl font-bold text-white">Krifa</span>
                <Leaf className="h-7 w-7 text-green-600" />
              </Link>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Empowering India's farmers with AI-powered agricultural solutions for sustainable and profitable farming.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#" className="text-gray-400 hover:text-green-400 transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Platform</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Crop Management</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Marketplace</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">IoT Dashboard</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Analytics</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Farmer Community</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Expert Consultation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors text-sm">Contact Us</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300 text-sm">support@krifa.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300 text-sm">1800-KRIFA-01</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-green-400" />
                  <span className="text-gray-300 text-sm">Pan India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">© 2025 Krifa. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition-colors text-sm">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
