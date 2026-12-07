export interface Parcel {
  _id: string;
  trackingNumber: string;
  sender: string;
  recipient: string;
  origin: string;
  destination: string;
  status: string;
  weight: number;
  expectedDelivery: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardProps {
  parcels: Parcel[];
}

export interface ParcelTableProps {
  parcels: Parcel[];
}

export interface ParcelRowProps {
  parcel: Parcel;
}
