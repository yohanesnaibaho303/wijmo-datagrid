import React, { useState, useEffect, useRef } from "react";
import "@grapecity/wijmo.styles/wijmo.css";
import { FlexGrid } from "@grapecity/wijmo.react.grid";
import { CollectionView } from "@grapecity/wijmo";
import { MinusCircleIcon, PlusCircleIcon, Save, SaveAll, SaveAllIcon, Search } from "lucide-react";

// Import the PageService class
import PageService from "./pageService";

const PageComponent = () => {
  // Start with empty data so grid is initially blank
  const [data] = useState([]);
  const pageService = new PageService();


  // Create CollectionView with empty data and enable change tracking
  const collectionView = new CollectionView(data, {
    trackChanges: true,
  });

  // Ref to track event handler attachment
  const isEventAttached = useRef(false);
  const gridRef = useRef(null);

  useEffect(() => {
    if (!isEventAttached.current) {
      collectionView.collectionChanged.addHandler(() => {
        console.clear();
        console.log("🚀 CollectionView Updated:");
        console.table({
          "✅ Added Rows": collectionView.itemsAdded.length ? collectionView.itemsAdded : "None",
          "✏️ Edited Rows": collectionView.itemsEdited.length ? collectionView.itemsEdited : "None",
          "❌ Deleted Rows": collectionView.itemsRemoved.length ? collectionView.itemsRemoved : "None",
        });
      });
      isEventAttached.current = true;
    }
  }, []);


  // Async function to fetch data using the service
  const handleFetchData = async () => {
    try {
      const response = await pageService.getEquipmentInfo();
      // Directly assign the fetched data to the CollectionView
      collectionView.sourceCollection = response.data;
      collectionView.refresh();
    } catch (error) {
      console.error("Error fetching data: ", error);
    }
  };

  // Handler to add a new row to the grid
  const handleAddNewRow = () => {
    // If a new row is already in progress, commit it first.
    if (collectionView.isAddingNew) {
      collectionView.commitNew();
    }
    // Add a new row; this new row will be flagged as 'new'
    collectionView.addNew();
    // Begin edit mode on the new row using the grid reference.
    if (gridRef.current) {
      gridRef.current.beginEdit();
    }
  };

    // Handler to save both new and edited rows.
  const handleSave = async () => {
    console.log("Save button clicked.");

    // End any pending editing on the grid.
    if (gridRef.current) {
      console.log("Finishing any pending grid editing.");
      gridRef.current.finishEditing();
    }

    // If a new row is in progress, commit it.
    if (collectionView.isAddingNew) {
      console.log("Committing new row in progress.");
      collectionView.commitNew();
    }

    // Refresh the CollectionView so that change tracking is up-to-date.
    collectionView.refresh();

    // Retrieve new and edited rows.
    const newRows = collectionView.itemsAdded;
    const updatedRows = collectionView.itemsEdited;

    console.log("New Rows detected:", newRows);
    console.log("Updated Rows detected:", updatedRows);

    // If there are no changes, exit.
    if (newRows.length === 0 && updatedRows.length === 0) {
      console.log("No changes detected. Nothing to save.");
      return;
    }

    // Process new rows: use POST.
    for (const newRow of newRows) {
      try {
        const response = await pageService.createEquipment(newRow);
        console.log("New row saved:", response.data);
        // console.log("iteration new row", newRow)
      } catch (err) {
        console.error("Error saving new row:", err);
      }
    }

    // Process updated rows: use PUT.
    for (const updatedRow of updatedRows) {
      try {
        const response = await pageService.updateEquipmentInfo(updatedRow);
        console.log("Updated row saved:", response.data);
        // console.log("iteration updated row", updatedRow)
      } catch (err) {
        console.error("Error updating row:", err);
      }
    }

    // After a successful save, clear the change tracking.
    collectionView.commitChanges();
    console.log("All changes have been successfully saved and committed.");
  };


  return (
    <div>
      <h2 className="text-4xl text-center pt-4">
        Wijmo FlexGrid - Clean Logs for Edits, New Rows, and Deletions
      </h2>
      <div className="p-10">
        <div className="gap-2 flex justify-between border my-3 p-4">
          <button onClick={handleFetchData} className="cursor-pointer border p-1 rounded-3xl">
            Fetch Data
          </button>
          <button onClick={handleAddNewRow} className="cursor-pointer">
            <PlusCircleIcon />
          </button>
          <button className="cursor-pointer">
            <MinusCircleIcon />
          </button>
          
        </div>
      </div>
      <FlexGrid
        itemsSource={collectionView}
        allowAddNew={false}
        allowDelete={false}
        allowSorting={true}
        isReadOnly={false}
      />
      <div className="flex justify-end me-5">

      <button onClick={handleSave} className="cursor-pointer mt-10 flex border">
            <SaveAllIcon />
            Update
          </button>
      </div>
    </div>
  );
};

export default PageComponent;
