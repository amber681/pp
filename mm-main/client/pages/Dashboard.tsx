import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ParkingStatusResponse,
  VehiclesListResponse,
  Vehicle,
} from "@shared/api";
import { LogOut, ParkingCircle, Car, Clock, Plus } from "lucide-react";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [parkingStatus, setParkingStatus] =
    useState<ParkingStatusResponse | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Refresh every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [statusRes, vehiclesRes] = await Promise.all([
        fetch("/api/parking-status"),
        fetch("/api/vehicles"),
      ]);

      if (!statusRes.ok || !vehiclesRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const status: ParkingStatusResponse = await statusRes.json();
      const vehiclesData: VehiclesListResponse = await vehiclesRes.json();

      setParkingStatus(status);
      setVehicles(vehiclesData.vehicles);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const parkedVehicles = vehicles.filter((v) => v.status === "parked");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🅿️ ParkManager</h1>
            <p className="text-gray-600 mt-1">User Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Logged in as</p>
              <p className="font-semibold text-gray-900">{user?.email}</p>
            </div>
            <Link to="/request-vehicle">
              <Button className="bg-blue-600 hover:bg-blue-700" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Request Parking
              </Button>
            </Link>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Parking Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Total Spaces</p>
                <p className="text-4xl font-bold mt-2">
                  {parkingStatus?.totalSpaces ?? 0}
                </p>
              </div>
              <ParkingCircle className="w-12 h-12 opacity-80" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Available Spaces</p>
                <p className="text-4xl font-bold mt-2">
                  {parkingStatus?.availableSpaces ?? 0}
                </p>
              </div>
              <Car className="w-12 h-12 opacity-80" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100">Occupied Spaces</p>
                <p className="text-4xl font-bold mt-2">
                  {parkingStatus?.occupiedSpaces ?? 0}
                </p>
              </div>
              <Clock className="w-12 h-12 opacity-80" />
            </div>
          </Card>
        </div>

        {/* Parked Vehicles */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Currently Parked Vehicles ({parkedVehicles.length})
          </h2>

          {parkedVehicles.length === 0 ? (
            <div className="text-center py-12">
              <Car className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">
                No vehicles currently parked
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Vehicle Number
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Entry Time
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {parkedVehicles.map((vehicle) => {
                    const entryTime = new Date(vehicle.entryTime);
                    const now = new Date();
                    const durationMs = now.getTime() - entryTime.getTime();
                    const hours = Math.floor(durationMs / (1000 * 60 * 60));
                    const minutes = Math.floor(
                      (durationMs % (1000 * 60 * 60)) / (1000 * 60),
                    );

                    return (
                      <tr
                        key={vehicle._id}
                        className="border-b border-gray-200 hover:bg-gray-50"
                      >
                        <td className="px-6 py-4 font-semibold text-gray-900">
                          {vehicle.vehicleNumber}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {entryTime.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {hours}h {minutes}m
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                            Parked
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
