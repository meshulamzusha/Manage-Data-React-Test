import React, { useState } from "react";

function SearchByName(props) {
  const [value, setValue] = useState("");
  const [terrorists, setTerrorists] = useState([]);
  const defaultImgUrl = "https://i.ibb.co/Hpf9JhhF/12.png";

  const searchTerrorist = (name) => {
    return props.tableData.filter((t) => t.name == name);
  };

  function handelSubmit(e) {
    e.preventDefault();
    const name = value;
    setTerrorists(searchTerrorist(name));
  };

  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input
          name="search"
          type="text"
          placeholder="type a terrorist name to search"
          onChange={(e) => {
            setValue(e.target.value);
          }}
        />
      </form>
      {terrorists.length > 0 && (
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Organization</th>
              <th>Attacks</th>
              <th>Status</th>
              <th>Summary</th>
            </tr>
            {}
            {terrorists.map((t) => {
              const src = t.imageUrl != null ? t.imageUrl : defaultImgUrl;
              return (
                <tr key={t.name}>
                  <td>
                    <img src={src} alt="terrorist image" />
                  </td>
                  {Object.values(t).map((value, index) => {
                    if (index == 5) return;
                    return <td key={value}>{value}</td>;
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SearchByName;
