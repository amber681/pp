import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  ParkingStatusResponse,
  VehiclesListResponse,
  Vehicle,
  VehicleRequestListResponse,
  VehicleRequest,
} from "@shared/api";
import {
  LogOut,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle,
  Loader2,
  ParkingCircle,
  Car,
  Clock,
  Check,
  X,
} from "lucide-react";

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Admin verification
  const isAdmin = user?.email === "admin@parking.com";

  if (user && !isAdmin) {
    navigate("/dashboard");
    return null;
  }

  const [parkingStatus, setParkingStatus] =
    useState<ParkingStatusResponse | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [pendingRequests, setPendingRequests] = useState<VehicleRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Form states
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [totalSpaces, setTotalSpaces] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [statusRes, vehiclesRes, requestsRes] = await Promise.all([
        fetch("/api/parking-status"),
        fetch("/api/vehicles"),
        fetch("/api/vehicle-requests/pending"),
      ]);

      if (!statusRes.ok || !vehiclesRes.ok || !requestsRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const status: ParkingStatusResponse = await statusRes.json();
      const vehiclesData: VehiclesListResponse = await vehiclesRes.json();
      const requestsData: VehicleRequestListResponse = await requestsRes.json();

      setParkingStatus(status);
      setVehicles(vehiclesData.vehicles);
      setPendingRequests(requestsData.requests);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  const handleAddVehicle = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/vehicles/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicleNumber: vehicleNumber.trim() }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to add vehicle");
      }

      setSuccess("Vehicle added successfully!");
      setVehicleNumber("");
      fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add vehicle");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRemoveVehicle = async (vehicle: Vehicle) => {
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/vehicles/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vehicleNumber: vehicle.vehicleNumber }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to remove vehicle");
      }

      setSuccess("Vehicle removed successfully!");
      fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove vehicle");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateParkingSpaces = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/parking-spaces", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ totalSpaces: parseInt(totalSpaces) }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to update parking spaces");
      }

      setSuccess("Parking spaces updated successfully!");
      setTotalSpaces("");
      fetchData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update parking spaces",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleApproveRequest = async (requestId: string) => {
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/vehicle-requests/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to approve request");
      }

      setSuccess("Request approved successfully!");
      fetchData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to approve request",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleRejectRequest = async (requestId: string) => {
    if (!rejectReason.trim()) {
      setError("Please provide a rejection reason");
      return;
    }

    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/vehicle-requests/reject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          reason: rejectReason,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to reject request");
      }

      setSuccess("Request rejected successfully!");
      setRejectingId(null);
      setRejectReason("");
      fetchData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reject request");
    } finally {
      setSubmitting(false);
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
            <p className="text-gray-600 mt-1">Admin Dashboard</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Logged in as</p>
              <p className="font-semibold text-gray-900">{user?.email}</p>
              <p className="text-xs text-indigo-600 font-medium">Admin</p>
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Vehicle Form */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Add Vehicle
            </h2>
            <form onSubmit={handleAddVehicle} className="space-y-4">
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
                  disabled={submitting}
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Vehicle
                  </>
                )}
              </Button>
            </form>
          </Card>

          {/* Update Parking Spaces Form */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Update Parking Spaces
            </h2>
            <form onSubmit={handleUpdateParkingSpaces} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Spaces
                </label>
                <Input
                  type="number"
                  value={totalSpaces}
                  onChange={(e) => setTotalSpaces(e.target.value)}
                  placeholder={`Current: ${parkingStatus?.totalSpaces}`}
                  disabled={submitting}
                  min="1"
                  required
                />
              </div>
              <Button
                type="submit"
                disabled={submitting}
                className="w-full bg-indigo-600 hover:bg-indigo-700"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Spaces"
                )}
              </Button>
            </form>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Quick Stats
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Total Vehicles</span>
                <span className="text-2xl font-bold text-blue-600">
                  {vehicles.length}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Parked Now</span>
                <span className="text-2xl font-bold text-green-600">
                  {parkedVehicles.length}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                <span className="text-gray-700">Occupancy</span>
                <span className="text-2xl font-bold text-orange-600">
                  {parkingStatus?.totalSpaces
                    ? Math.round(
                        ((parkingStatus?.occupiedSpaces || 0) /
                          parkingStatus.totalSpaces) *
                          100,
                      )
                    : 0}
                  %
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Pending Requests */}
        {pendingRequests.length > 0 && (
          <Card className="p-6 mt-8 border-2 border-yellow-200 bg-yellow-50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
              Pending Vehicle Requests ({pendingRequests.length})
            </h2>

            {rejectingId && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="font-semibold text-red-900 mb-3">
                  Rejection Reason for{" "}
                  {
                    pendingRequests.find((r) => r._id === rejectingId)
                      ?.vehicleNumber
                  }
                  :
                </p>
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="e.g., No more parking spaces available"
                    disabled={submitting}
                  />
                  <Button
                    onClick={() => handleRejectRequest(rejectingId)}
                    disabled={submitting || !rejectReason.trim()}
                    variant="destructive"
                  >
                    {submitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <X className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    onClick={() => {
                      setRejectingId(null);
                      setRejectReason("");
                    }}
                    variant="outline"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4">
              {pendingRequests.map((request) => (
                <div
                  key={request._id}
                  className="p-4 bg-white rounded-lg border-2 border-yellow-300 flex justify-between items-center"
                >
                  <div>
                    <p className="font-bold text-lg text-gray-900">
                      {request.vehicleNumber}
                    </p>
                    <p className="text-sm text-gray-600">
                      Requested by: {request.userEmail}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(request.requestedAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleApproveRequest(request._id!)}
                      disabled={submitting || rejectingId !== null}
                      className="bg-green-600 hover:bg-green-700"
                      size="sm"
                    >
                      {submitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Check className="w-4 h-4 mr-1" />
                      )}
                      Approve
                    </Button>
                    <Button
                      onClick={() => setRejectingId(request._id!)}
                      disabled={submitting || rejectingId !== null}
                      variant="destructive"
                      size="sm"
                    >
                      <X className="w-4 h-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Parked Vehicles */}
        <Card className="p-6 mt-8">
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
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                      Action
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
                        <td className="px-6 py-4">
                          <Button
                            onClick={() => handleRemoveVehicle(vehicle)}
                            disabled={submitting}
                            size="sm"
                            variant="destructive"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove
                          </Button>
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
