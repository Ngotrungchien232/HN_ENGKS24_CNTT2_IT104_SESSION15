import React from "react";
import StudentRow from "./StudentRow";

const students = [
  { id: "SV001", name: "Nguyễn Văn A", birthday: "21/12/2023", email: "nva@gmail.com", status: "active" },
  { id: "SV002", name: "Nguyễn Thị B", birthday: "21/11/2022", email: "ntb@gmail.com", status: "inactive" }
];

export default function StudentTable() {
  return (
    <table border={1} cellPadding={8} style={{ width: "100%", textAlign: "center" }}>
      <thead>
        <tr>
          <th>STT</th>
          <th>Mã sinh viên</th>
          <th>Tên sinh viên</th>
          <th>Ngày sinh</th>
          <th>Email</th>
          <th>Trạng thái</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s, idx) => (
          <StudentRow key={s.id} student={s} index={idx} />
        ))}
      </tbody>
    </table>
  );
}
