"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportBudgetsPDF({ budgets, expenses }) {

  const exportPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Budgets Report", 14, 15);

    const tableData = budgets.map((budget, index) => {

      const spent = expenses
        .filter(exp => exp.budgetId === budget.id)
        .reduce((sum, item) => sum + Number(item.amount), 0);

      const remaining = Number(budget.amount) - spent;

      return [
        index + 1,
        budget.name,
        `₹${budget.amount}`,
        `₹${spent}`,
        `₹${remaining}`,
        budget.createdBy
      ];
    });

    autoTable(doc, {
      head: [["#", "Budget Name", "Total", "Spent", "Remaining", "Created By"]],
      body: tableData,
      startY: 25,
    });

    doc.save("budgets_report.pdf");
  };

  return (
    <button
      onClick={exportPDF}
      className="bg-green-600 text-white px-4 py-2 rounded"
    >
      Export Budgets PDF
    </button>
  );
}
