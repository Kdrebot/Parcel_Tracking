import type { DashboardProps } from "../types/parcelTypes";

export default function Dashboard({ parcels }: DashboardProps) {
  const totalParcels = parcels.length;

  const processing = parcels.filter(
    (parcel) => parcel.status === "Processing",
  ).length;

  const inTransit = parcels.filter(
    (parcel) => parcel.status === "In Transit",
  ).length;

  const outForDelivery = parcels.filter(
    (parcel) => parcel.status === "Out for Delivery",
  ).length;

  const delivered = parcels.filter(
    (parcel) => parcel.status === "Delivered",
  ).length;

  const delayed = parcels.filter(
    (parcel) => parcel.status === "Delayed",
  ).length;

  return (
    <section className="dashboard">
      <div className="statCard total">
        <h3>Total Parcels</h3>
        <p>{totalParcels}</p>
      </div>

      <div className="statCard processing">
        <h3>Processing</h3>
        <p>{processing}</p>
      </div>

      <div className="statCard inTransit">
        <h3>In Transit</h3>
        <p>{inTransit}</p>
      </div>

      <div className="statCard outForDelivery">
        <h3>Out for Delivery</h3>
        <p>{outForDelivery}</p>
      </div>

      <div className="statCard delivered">
        <h3>Delivered</h3>
        <p>{delivered}</p>
      </div>

      <div className="statCard delayed">
        <h3>Delayed</h3>
        <p>{delayed}</p>
      </div>
    </section>
  );
}
