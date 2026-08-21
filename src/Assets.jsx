function Assets({ assets, onHandleDelete, onHandleEdit }) {
  async function handleDelete(id) {
    await fetch(`http://localhost:3000/assets/${id}`, {
      method: "DELETE",
    });
    onHandleDelete();
  }

  return (
    <div>
      {assets.map((data) => (
        <div key={data.id}>
          <p> {data.id}</p>
          <p> {data.namaUser}</p>
          <p> {data.divisi}</p>
          <p> {data.windowsVersion}</p>
          <p> {data.RAM}</p>
          <p> {data.memory}</p>
          <button onClick={() => handleDelete(data.id)}>Delete</button>
          <button onClick={() => onHandleEdit(data)}>Edit</button>
        </div>
      ))}
    </div>
  );
}

export default Assets;
