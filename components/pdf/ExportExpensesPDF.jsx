"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportExpensesPDF({ expenses }) {
  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Expenses Report", 14, 15);

    const tableData = expenses.map((item, index) => [
      index + 1,
      item.name,
      `₹${item.amount}`,
      item.createdAt ? item.createdAt.split("T")[0] : "-"
    ]);

    autoTable(doc, {
      head: [["#", "Name", "Amount", "Date"]],
      body: tableData,
      startY: 25,
    });

    doc.save("expenses_report.pdf");
  };

  return (
    <button
      onClick={exportPDF}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
    >
      Export Expenses PDF
    </button>
  );
}
