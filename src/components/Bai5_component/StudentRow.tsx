import React from "react";

interface Student {
  id: string;
  name: string;
  birthday: string;
  email: string;
  status: "active" | "inactive";
}

export default function StudentRow({ student, index }: { student: Student; index: number }) {
  return (
    <tr>
      <td>{index + 1}</td>
      <td>{student.id}</td>
      <td>{student.name}</td>
      <td>{student.birthday}</td>
      <td>{student.email}</td>
      <td style={{ color: student.status === "active" ? "green" : "red" }}>
        {student.status === "active" ? "Đang hoạt động" : "Ngừng hoạt động"}
      </td>
      <td>
        <button>Chi tiết</button>
        <button>Sửa</button>
        <button>Xóa</button>
      </td>
    </tr>
  );
}
