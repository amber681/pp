import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { VehicleRequestListResponse, ParkingStatusResponse } from "@shared/api";
import {
  LogOut,
  Plus,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";

export default function RequestVehicle() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [vehicleNumber, setVehicleNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [requests, setRequests] = useState<any[]>([]);
  const [parkingStatus, setParkingStatus] =
    useState<ParkingStatusResponse | null>(null);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [requestsRes, statusRes] = await Promise.all([
        fetch(`/api/vehicle-requests/user?userId=${user?.uid}`),
        fetch("/api/parking-status"),
      ]);

      if (requestsRes.ok) {
        const data: VehicleRequestListResponse = await requestsRes.json();
        setRequests(data.requests);
      }

      if (statusRes.ok) {
        const status: ParkingStatusResponse = await statusRes.json();
        setParkingStatus(status);
      }
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  const handleRequestVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/vehicle-requests/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          vehicleNumber: vehicleNumber.trim(),
          userId: user?.uid,
          userEmail: user?.email,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to request vehicle");
      }

      setSuccess(data.message);
      setVehicleNumber("");
      fetchData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to request vehicle",
      );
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-green-100 text-green-700 border-green-300";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "scheduled":
        return <CheckCircle className="w-5 h-5" />;
      case "pending":
        return <Clock className="w-5 h-5" />;
      case "rejected":
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">🅿️ ParkManager</h1>
            <p className="text-gray-600 mt-1">Request Parking Space</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Logged in as</p>
              <p className="font-semibold text-gray-900">{user?.email}</p>
            </div>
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
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-green-700">{success}</p>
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
              <MapPin className="w-12 h-12 opacity-80" />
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
              <CheckCircle className="w-12 h-12 opacity-80" />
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Request Vehicle Form */}
          <Card className="p-6 lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Request Parking
            </h2>
            <form onSubmit={handleRequestVehicle} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Vehicle Number
                </label>
                <Input
                  type="text"
                  value={vehicleNumber}
                  onChange={(e) =>
                    setVehicleNumber(e.target.value.toUpperCase())
                  }
                  placeholder="e.g., MH01AB1234"
                  disabled={loading}
                  required
                />
                <p className="text-xs text-gray-500 mt-2">
                  {parkingStatus && parkingStatus.availableSpaces > 0
                    ? `✓ Space available! Request will be auto-approved.`
                    : `⚠ Limited spaces. Admin review required.`}
                </p>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Requesting...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Submit Request
                  </>
                )}
              </Button>
            </form>

            {/* Info Box */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700 font-semibold mb-2">
                How it works:
              </p>
              <ul className="text-xs text-blue-600 space-y-1">
                <li>✓ If space available → Auto-approved</li>
                <li>⏳ If full → Pending admin review</li>
                <li>📋 Check status below</li>
              </ul>
            </div>
          </Card>

          {/* Requests List */}
          <Card className="p-6 lg:col-span-2">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Your Requests ({requests.length})
            </h2>

            {requests.length === 0 ? (
              <div className="text-center py-12">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No requests yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {requests.map((request) => {
                  const requestDate = new Date(request.requestedAt);
                  const approvedDate = request.approvedAt
                    ? new Date(request.approvedAt)
                    : null;

                  return (
                    <div
                      key={request._id}
                      className={`p-4 rounded-lg border-2 ${getStatusColor(request.status)}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(request.status)}
                          <div>
                            <p className="font-bold text-lg">
                              {request.vehicleNumber}
                            </p>
                            <p className="text-sm opacity-75">
                              {request.status.charAt(0).toUpperCase() +
                                request.status.slice(1)}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold uppercase">
                          {request.status === "scheduled" && "✓ APPROVED"}
                          {request.status === "pending" && "⏳ PENDING"}
                          {request.status === "rejected" && "✗ REJECTED"}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="w-full bg-gray-300 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full transition-all ${
                              request.status === "scheduled"
                                ? "bg-green-500"
                                : request.status === "pending"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{
                              width:
                                request.status === "scheduled"
                                  ? "100%"
                                  : request.status === "pending"
                                    ? "50%"
                                    : "0%",
                            }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-xs space-y-1">
                        <p>
                          Requested:{" "}
                          <span className="font-semibold">
                            {requestDate.toLocaleString()}
                          </span>
                        </p>
                        {approvedDate && (
                          <p>
                            Approved:{" "}
                            <span className="font-semibold">
                              {approvedDate.toLocaleString()}
                            </span>
                          </p>
                        )}
                        {request.rejectionReason && (
                          <p className="text-red-600">
                            Reason: {request.rejectionReason}
                          </p>
                        )}
                        {request.notes && (
                          <p className="text-gray-600">
                            Notes: {request.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
