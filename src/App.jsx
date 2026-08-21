// import "./App.css";

import { useEffect, useState } from "react";
import Assets from "./Assets";
import AssetsForm from "./AssetsForm";

function App() {
  const [assets, setAssets] = useState([]);
  const [edit, setEdit] = useState(null);

  async function fetchData() {
    const response = await fetch("http://localhost:3000/assets");
    const data = await response.json();

    setAssets(data);
  }

  useEffect(function () {
    fetchData();
  }, []);

  function handleAddAsset() {
    fetchData();
    console.log("Asset baru ditambahkan");
  }

  function handleEdit(data) {
    setEdit(data);
  }

  function handleClearForm() {
    setEdit(null);
  }

  return (
    <div>
      <AssetsForm
        onHandleAddAsset={handleAddAsset}
        edit={edit}
        onHandleClearForm={handleClearForm}
      />
      <Assets
        assets={assets}
        onHandleDelete={fetchData}
        onHandleEdit={handleEdit}
      />
    </div>
  );
}

export default App;
