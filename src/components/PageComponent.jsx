import React, { useState, useEffect, useRef } from "react";
import "@grapecity/wijmo.styles/wijmo.css";
import { FlexGrid } from "@grapecity/wijmo.react.grid";
import { CollectionView } from "@grapecity/wijmo";

const PageComponent = () => {
  // Sample data
  const [data] = useState([
    { id: 1, name: "Alice", age: 28, city: "New York" },
    { id: 2, name: "Bob", age: 34, city: "Los Angeles" },
    { id: 3, name: "Charlie", age: 40, city: "Chicago" }
  ]);

  // Create CollectionView and enable change tracking
  const collectionView = new CollectionView(data, {
    trackChanges: true, // Track added, removed, edited items
  });

  // Ref to track event handler attachment
  const isEventAttached = useRef(false);

  useEffect(() => {
    if (!isEventAttached.current) {
      collectionView.collectionChanged.addHandler(() => {
        // 🔹 Clear the console before logging new changes
        console.clear();

        console.log("🚀 CollectionView Updated:");
        console.table({
          "✅ Added Rows": collectionView.itemsAdded.length ? collectionView.itemsAdded : "None",
          "✏️ Edited Rows": collectionView.itemsEdited.length ? collectionView.itemsEdited : "None",
          "❌ Deleted Rows": collectionView.itemsRemoved.length ? collectionView.itemsRemoved : "None",
        });
      });

      // Mark event as attached
      isEventAttached.current = true;
    }
  }, []);

  return (
    <div>
      <h2 className="text-4xl">Wijmo FlexGrid - Clean Logs for Edits, New Rows, and Deletions</h2>
      <div className="gap-2">
        <button>Fetch</button>
        <button>Fetch</button>
        <button>Fetch</button>
        <button>Fetch</button>
        <button>Fetch</button>
      </div>
      <FlexGrid 
        itemsSource={collectionView} 
        allowAddNew={false}  
        allowDelete={false}  
        allowSorting={true}  
        isReadOnly={false}  
      />
    </div>
  );
};

export default PageComponent;
