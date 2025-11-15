import React, { useState, useEffect, useCallback } from "react";
import Domo from "ryuu.js";

const PovitTable = () => {
  const [rowData, setRowData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  

  const fetchhittdata = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await Domo.get(
        `/data/v1/Retention_data`
      );
      console.log("retention data:", data);
      setRowData(data || []);
    } catch (error) {
      console.error("Error fetching HITT data:", error);
      setError(error.message || "Failed to fetch data");
      setRowData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchhittdata();
  }, [fetchhittdata]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">API Data Fetch</h1>
      
      {loading && <p>Loading...</p>}
      
      {error && <p className="text-red-600">Error: {error}</p>}
      
      {!loading && !error && (
        <div>
          <p className="mb-2">Total Records: {rowData.length}</p>
          <pre className="bg-gray-100 p-4 rounded overflow-auto max-h-96">
            {JSON.stringify(rowData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default PovitTable;