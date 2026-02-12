import { useState } from "react";
import "./TerroristTable.css";
import data from "../../data/data.json";
import SearchByName from "../searchByName/SearchByName";
import SearchByAttacks from "../SearchByAttacks/SearchByAttacks";

function TerroristTable() {
  const defaultImgUrl = "https://i.ibb.co/Hpf9JhhF/12.png";

  return (
    <div>
      <SearchByName tableData={data} />
      <SearchByAttacks tableData={data}/>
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
          {data.map((t) => {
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
    </div>
  );
}

export default TerroristTable;
