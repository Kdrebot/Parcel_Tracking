import type { ParcelRowProps } from "../types/parcelTypes";

export default function ParcelRow({ parcel }: ParcelRowProps) {
  const statusClass = parcel.status.toLowerCase().replaceAll(" ", "-");

  return (
    <tr>
      <td>{parcel.trackingNumber}</td>
      <td>{parcel.sender}</td>
      <td>{parcel.recipient}</td>
      <td>{parcel.origin}</td>
      <td>{parcel.destination}</td>

      <td>
        <span className={`status ${statusClass}`}>{parcel.status}</span>
      </td>

      <td>{parcel.weight} kg</td>
      <td>{parcel.expectedDelivery.slice(0, 10)}</td>
    </tr>
  );
}
