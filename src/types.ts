export type Status = "available" | "borrowed";
//แทนที่ never ด้วย literal union ของ "available" กับ "borrowed" ตามโจทย์ (ไม่ใช้ enum)
//ทำให้ตัวแปรที่เป็น Status ถือได้เฉพาะสองค่านี้เท่านั้น

export interface Equipment {
  id: number;
  name: string;
  status: Status;
  borrowedBy?: string;
}