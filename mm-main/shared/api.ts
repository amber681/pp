/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

export interface DemoResponse {
  message: string;
}

export interface Vehicle {
  _id?: string;
  vehicleNumber: string;
  entryTime: Date;
  exitTime?: Date;
  status: "parked" | "exited";
}

export interface ParkingSpace {
  _id?: string;
  totalSpaces: number;
  occupiedSpaces: number;
  availableSpaces: number;
  lastUpdated: Date;
}

export interface VehiclesListResponse {
  vehicles: Vehicle[];
  totalVehicles: number;
  parkedVehicles: number;
}

export interface ParkingStatusResponse {
  totalSpaces: number;
  availableSpaces: number;
  occupiedSpaces: number;
  parkedVehicles: number;
}

export interface AddVehicleRequest {
  vehicleNumber: string;
}

export interface RemoveVehicleRequest {
  vehicleNumber: string;
}

export interface UpdateParkingSpaceRequest {
  totalSpaces: number;
}

export interface VehicleRequest {
  _id?: string;
  userId: string;
  userEmail: string;
  vehicleNumber: string;
  status: "pending" | "scheduled" | "rejected";
  requestedAt: Date;
  approvedAt?: Date;
  approvedBy?: string;
  rejectionReason?: string;
  notes?: string;
}

export interface RequestVehicleRequest {
  vehicleNumber: string;
}

export interface VehicleRequestListResponse {
  requests: VehicleRequest[];
  totalRequests: number;
  pendingRequests: number;
  scheduledRequests: number;
}

export interface ApproveRequestRequest {
  requestId: string;
  notes?: string;
}

export interface RejectRequestRequest {
  requestId: string;
  reason: string;
}
