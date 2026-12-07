import type { ParcelTableProps } from "../types/parcelTypes";
import ParcelRow from "./ParcelRow";

export default function ParcelTable({ parcels }: ParcelTableProps) {
  return (
    <section className="parcelTableContainer">
      <h2>Parcel Records</h2>

      <div className="tableWrapper">
        <table className="parcelTable">
          <thead>
            <tr>
              <th>Tracking Number</th>
              <th>Sender</th>
              <th>Recipient</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Weight</th>
              <th>Expected Delivery</th>
            </tr>
          </thead>

          <tbody>
            {parcels.map((parcel) => (
              <ParcelRow key={parcel._id} parcel={parcel} />
            ))}
          </tbody>
        </table>
      </div>

      {parcels.length === 0 && (
        <p className="emptyMessage">No parcels found.</p>
      )}
    </section>
  );
}
