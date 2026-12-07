import { useEffect, useState } from "react";
import axios from "axios";

import NavBar from "./components/NavBar";
import Dashboard from "./components/Dashboard";
import ParcelTable from "./components/ParcelTable";

import type { Parcel } from "./types/parcelTypes";

import "./App.css";

export default function App() {
  const [parcels, setParcels] = useState<Parcel[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [responseMessage, setResponseMessage] = useState<string>("");

  async function getParcelsFromDb() {
    try {
      const response = await axios.get("http://localhost:3000/parcels");

      setParcels(response.data);
      setResponseMessage("");
    } catch (error) {
      console.log(error);
      setResponseMessage("Unable to retrieve parcels.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getParcelsFromDb();
  }, []);

  return (
    <>
      <NavBar />

      <main className="mainContainer">
        <div className="pageHeading">
          <h2>Operations Overview</h2>
          <p>Monitor and manage parcel deliveries.</p>
        </div>

        {loading ? (
          <p>Loading parcels...</p>
        ) : responseMessage ? (
          <p className="errorMessage">{responseMessage}</p>
        ) : (
          <>
            <Dashboard parcels={parcels} />

            <ParcelTable parcels={parcels} />
          </>
        )}
      </main>
    </>
  );
}
