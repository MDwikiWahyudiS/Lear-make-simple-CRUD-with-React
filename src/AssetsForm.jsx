import { useEffect, useState } from "react";

function AssetsForm({ onHandleAddAsset, onHandleClearForm, edit }) {
  const [namaUser, setNamaUser] = useState("");
  const [divisi, setDivisi] = useState("");
  const [windwosVer, setWindowsVer] = useState("");
  const [ram, setRam] = useState("");
  const [memory, setMemory] = useState("");

  function clearForm() {
    setNamaUser("");
    setDivisi("");
    setWindowsVer("");
    setRam("");
    setMemory("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const newAsset = {
      namaUser,
      divisi,
      windowsVersion: windwosVer,
      RAM: ram,
      memory,
    };

    if (edit === null) {
      await fetch("http://localhost:3000/assets", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(newAsset),
      });

      console.log("Mode Tambah");
    } else {
      await fetch(`http://localhost:3000/assets/${edit.id}`, {
        method: "PUT",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(newAsset),
      });
      console.log("Mode Edit");
    }

    onHandleAddAsset();
    clearForm();
    onHandleClearForm();

    return console.log(newAsset);
  }

  useEffect(
    function () {
      if (edit) {
        setNamaUser(edit.namaUser);
        setDivisi(edit.divisi);
        setWindowsVer(edit.windowsVersion);
        setRam(edit.RAM);
        setMemory(edit.memory);
      }
    },
    [edit],
  );

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input value={namaUser} onChange={(e) => setNamaUser(e.target.value)} />
        <input value={divisi} onChange={(e) => setDivisi(e.target.value)} />
        <input
          value={windwosVer}
          onChange={(e) => setWindowsVer(e.target.value)}
        />
        <input value={ram} onChange={(e) => setRam(e.target.value)} />
        <input value={memory} onChange={(e) => setMemory(e.target.value)} />
      </div>
      <button>{edit === null ? "Tambah" : "Edit"}</button>
    </form>
  );
}

export default AssetsForm;
