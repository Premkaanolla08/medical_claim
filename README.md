🏥 Medical Claim Review Dashboard

A simple and clean frontend dashboard built using React (Vite) and Tailwind CSS to review medical claims.

The application displays a PDF document and its extracted JSON data side-by-side, making it easy for reviewers to compare claim details and identify discrepancies.

🌐 Live Demo

👉 https://premkaanolla08.github.io/medical_claim/

📌 Features
🖥 Split Screen Layout

Left Panel – PDF Viewer (Claim Document)

Right Panel – Structured Claim Data

📄 Claim Summary

Displays:

Claim ID

Claim Type

Claim Status

Claimed Amount

Actual Bills Total

Discrepancy Amount

Discrepancy Reason

Discrepancy amount is calculated dynamically from the JSON data.

👤 Patient Information

Patient Name

Date of Birth

Policy Number

Contact Details

🧾 Bills Section

For each bill:

Invoice Number

Date

Amount

Page Number (clickable → jumps to PDF page)

Each bill contains a table of items with:

Item Name

Category

Amount

NME Flag

Deduction Reason

🔴 Items where is_nme: true are highlighted in red for quick identification.

⚠️ Audit Issues

Displays:

Medical Legibility Flags

Policy Violations

Total counts

Detailed issue descriptions

📑 Document Segments

Lists document types

Displays corresponding page numbers

Page numbers are clickable and navigate within the PDF

🛠 Tech Stack

React (Vite)

Tailwind CSS

react-pdf

JavaScript (ES6+)
