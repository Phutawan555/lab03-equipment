// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"

import { useState, type FormEvent } from "react";

export interface AddFormProps {
  onAdd: (name: string) => boolean;
}

export function AddForm({ onAdd }: AddFormProps) {
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const added = onAdd(name);
    if (added) {
      setName("");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        ชื่ออุปกรณ์
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <button type="submit">เพิ่ม</button>
    </form>
  );
}