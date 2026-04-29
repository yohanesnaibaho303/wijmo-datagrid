import React, { useState } from "react";
import { FlexGrid } from "@mescius/wijmo.react.grid";
import { ComboBox } from "@mescius/wijmo.react.input";
import { CollectionView } from "@mescius/wijmo";
import "@mescius/wijmo.styles/wijmo.css";

export default function EquipContainer() {
  // ===== 1. DATA =====
  const rawData = [
    { id: 1, name: "John", age: 25, country: "US", salary: 5000 },
    { id: 2, name: "Anna", age: 30, country: "UK", salary: 7000 },
    { id: 3, name: "Budi", age: 22, country: "ID", salary: 4000 },
    { id: 4, name: "Siti", age: 28, country: "ID", salary: 6000 }
  ];

  // ===== 2. COLLECTION VIEW =====
  const [view] = useState(
    new CollectionView(rawData, {
      pageSize: 2 // paging,
    })
  );

  // ===== 3. FILTER (Input Control) =====
  const countries = ["All", "US", "UK", "ID"];

  const handleFilter = (value) => {
    if (value === "All") {
      view.filter = null;
    } else {
      view.filter = (item) => item.country === value;
    }
  };

  // ===== 4. EVENT HANDLING =====
  const onCellEditEnding = (s, e) => {
    const col = s.columns[e.col];
    if (col.binding === "age") {
      const value = s.getCellData(e.row, e.col);
      if (value < 18) {
        alert("Age must be >= 18");
        e.cancel = true;
      }
    }
  };

  const onSelectionChanged = (s) => {
    const item = s.collectionView.currentItem;
    console.log("Selected:", item);
  };

  // ===== 5. CUSTOM CELL (Styling) =====
  const formatItem = (s, e) => {
    if (e.panel === s.cells) {
      const item = s.rows[e.row].dataItem;

      // conditional color
      if (s.columns[e.col].binding === "salary") {
        if (item.salary > 6000) {
          e.cell.style.color = "green";
        } else {
          e.cell.style.color = "red";
        }
      }
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Wijmo FlexGrid Demo</h2>

      {/* ===== INPUT CONTROL ===== */}
      <ComboBox
        itemsSource={countries}
        selectedIndex={0}
        selectedIndexChanged={(s) => handleFilter(s.text)}
      />

      {/* ===== FLEXGRID ===== */}
      <FlexGrid
        itemsSource={view} // binding ke CollectionView
        allowSorting={true}
        allowFiltering={true}
        allowGrouping={true}
        isReadOnly={false} // enable editing
        selectionMode="Row"
        initialized={(s) => {
          s.formatItem.addHandler(formatItem);
        }}
        cellEditEnding={onCellEditEnding}
        selectionChanged={onSelectionChanged}
      />
    </div>
  );
}