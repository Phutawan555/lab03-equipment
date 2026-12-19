import { useState } from "react";
import {
  addItem,
  borrowItem,
  listAvailable,
  removeItem,
  returnItem,
} from "./domain/borrowRules";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { useDocumentTitle } from "./hooks/useDocumentTitle";
import { loadItems, saveItems } from "./data/store";
import type { Equipment } from "./types";

const USER_ID = "ก้อง";

function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return String(err);
}

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableCount = listAvailable(items).length;
  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleBorrow(id: number): void {
    try {
      const next = borrowItem(items, id, USER_ID);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  }

  function handleReturn(id: number): void {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  }

  function handleRemove(id: number): void {
    try {
      const next = removeItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  }

  function handleAdd(name: string): boolean {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
      return true;
    } catch (err) {
      setMessage(getErrorMessage(err));
      return false;
    }
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>{`มีอุปกรณ์ ${items.length} รายการ · ว่าง ${availableCount}`}</p>

      {message !== "" && <p role="alert">{message}</p>}

      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}