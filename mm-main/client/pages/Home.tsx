import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ParkingCircle,
  BarChart3,
  Users,
  Zap,
  Shield,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">🅿️ ParkManager</h1>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-blue-600 hover:bg-blue-700">Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
              Smart Parking Management Made Simple
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Track vehicles, monitor parking spaces in real-time, and manage
              your parking facility with ease. Built for modern parking
              operations.
            </p>
            <div className="flex gap-4">
              <Link to="/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl h-96 flex items-center justify-center">
              <ParkingCircle className="w-40 h-40 text-white opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful Features
            </h3>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage parking efficiently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <ParkingCircle className="w-12 h-12 text-blue-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Real-Time Tracking
              </h4>
              <p className="text-gray-600">
                Monitor parking spaces and vehicle status in real-time with live
                updates
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <BarChart3 className="w-12 h-12 text-indigo-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Analytics & Reports
              </h4>
              <p className="text-gray-600">
                Get detailed insights into parking patterns and occupancy rates
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <Users className="w-12 h-12 text-green-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                User-Friendly Dashboard
              </h4>
              <p className="text-gray-600">
                Intuitive interface for both users and administrators
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <Zap className="w-12 h-12 text-yellow-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Fast & Reliable
              </h4>
              <p className="text-gray-600">
                Built with performance in mind for rapid, responsive operations
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <Shield className="w-12 h-12 text-red-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Secure Authentication
              </h4>
              <p className="text-gray-600">
                Firebase-powered security with email and Google authentication
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all">
              <Users className="w-12 h-12 text-purple-600 mb-4" />
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                Admin Controls
              </h4>
              <p className="text-gray-600">
                Comprehensive admin panel to manage vehicles and parking spaces
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-gray-900 text-center mb-16">
            How It Works
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  1
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Sign Up
                </h4>
                <p className="text-gray-600">
                  Create your account using email or Google authentication
                </p>
              </div>
              {/* Arrow */}
              <div className="hidden md:block absolute right-0 top-8 w-8 translate-x-full">
                <ArrowRight className="w-8 h-8 text-gray-300" />
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  2
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  View Dashboard
                </h4>
                <p className="text-gray-600">
                  Check available spaces and view all parked vehicles
                </p>
              </div>
              {/* Arrow */}
              <div className="hidden md:block absolute right-0 top-8 w-8 translate-x-full">
                <ArrowRight className="w-8 h-8 text-gray-300" />
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  3
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  Manage (Admin)
                </h4>
                <p className="text-gray-600">
                  Add/remove vehicles and configure parking spaces
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-20 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold mb-6">
            Ready to Transform Your Parking Management?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Start your free journey with ParkManager today
          </p>
          <Link to="/signup">
            <Button
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
            >
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white font-bold mb-4">ParkManager</h4>
              <p>Smart parking management for the modern world</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#help" className="hover:text-white transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#privacy" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#terms" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p>&copy; 2024 ParkManager. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
