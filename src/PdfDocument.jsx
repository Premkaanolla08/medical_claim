import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 30, fontSize: 11 },
  section: { marginBottom: 12 },
  heading: { fontSize: 16, marginBottom: 6 },
  subheading: { fontSize: 13, marginBottom: 4 },
  row: { flexDirection: "row", marginBottom: 2 },
  label: { width: 150, fontWeight: "bold" },

  tableHeader: {
    flexDirection: "row",
    borderBottom: 1,
    marginBottom: 3,
    paddingBottom: 2,
  },
  tableRow: {
    flexDirection: "row",
    marginBottom: 2,
  },

  col1: { width: "35%" },
  col2: { width: "25%" },
  col3: { width: "15%" },
  col4: { width: "10%" },
  col5: { width: "15%" },

  nme: { color: "red" },
});

const PdfDocument = ({ data }) => {
  const bills = data.edited_data.nme_analysis.bills;

  const actualBillsTotal = bills.reduce(
    (sum, b) => sum + parseFloat(b.bill.net_amount || 0),
    0
  );

  const audit = data.audit_analysis;
  const patient = data.edited_data.patient_summary.patient_details;
  const hosp =
    data.edited_data.patient_summary.hospitalization_details;
  const segments = data.segments.aggregated_segments;

  return (
    <Document>
      <Page style={styles.page}>

        {/* CLAIM SUMMARY */}
        <View style={styles.section}>
          <Text style={styles.heading}>Claim Summary</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Claim ID:</Text>
            <Text>{data.claim_id}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Claim Type:</Text>
            <Text>{data.claim_type}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Status:</Text>
            <Text>{data.status}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Claimed Amount:</Text>
            <Text>{hosp.claimed_amount}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Actual Bills Total:</Text>
            <Text>{actualBillsTotal.toFixed(2)}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Discrepancy:</Text>
            <Text>{audit.discrepancy_amount}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Reason:</Text>
            <Text>{audit.discrepancy_reason}</Text>
          </View>
        </View>

        {/* PATIENT INFO */}
        <View style={styles.section}>
          <Text style={styles.heading}>Patient Info</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Name:</Text>
            <Text>{patient.patient_name}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>DOB:</Text>
            <Text>{patient.patient_dob}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Policy No:</Text>
            <Text>{patient.patient_policy_no}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Mobile:</Text>
            <Text>{patient.patient_mobile}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Email:</Text>
            <Text>{patient.patient_email}</Text>
          </View>
        </View>

        {/* BILLS */}
        <View style={styles.section}>
          <Text style={styles.heading}>Bills</Text>

          {bills.map((billData, i) => (
            <View key={i} style={{ marginBottom: 8 }}>
              <Text style={styles.subheading}>
                Invoice: {billData.bill.invoice_number}
              </Text>

              <Text>Bill Date: {billData.bill.bill_date}</Text>
              <Text>Amount: {billData.bill.net_amount}</Text>
              <Text>Page Number: {billData.bill.page_number}</Text>

              {/* ITEMS TABLE */}
              <View style={{ marginTop: 4 }}>
                <View style={styles.tableHeader}>
                  <Text style={styles.col1}>Item</Text>
                  <Text style={styles.col2}>Category</Text>
                  <Text style={styles.col3}>Amount</Text>
                  <Text style={styles.col4}>NME</Text>
                  <Text style={styles.col5}>Reason</Text>
                </View>

                {billData.items.map((item, idx) => (
                  <View key={idx} style={styles.tableRow}>
                    <Text style={[styles.col1, item.is_nme && styles.nme]}>
                      {item.item_name}
                    </Text>
                    <Text style={styles.col2}>{item.category}</Text>
                    <Text style={styles.col3}>{item.final_amount}</Text>
                    <Text style={styles.col4}>
                      {item.is_nme ? "Yes" : "No"}
                    </Text>
                    <Text style={styles.col5}>
                      {item.deduction_reason || "-"}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* AUDIT ISSUES */}
        <View style={styles.section}>
          <Text style={styles.heading}>Audit Issues</Text>

          <Text>
            Medical Legibility Issues: {audit.medical_legibility_issues}
          </Text>
          <Text>
            Policy Violations Count: {audit.policy_violations_count}
          </Text>

          <Text style={styles.subheading}>Medical Flags</Text>
          {audit.medical_legibility.flagged_items.map((f, i) => (
            <Text key={i}>
              • {f.item_name} — {f.flag_reason}
            </Text>
          ))}

          <Text style={styles.subheading}>Policy Violations</Text>
          {audit.policy_violations.map((v, i) => (
            <Text key={i}>
              • {v.item_name} — {v.violation_details}
            </Text>
          ))}
        </View>

        {/* DOCUMENT SEGMENTS */}
        <View style={styles.section}>
          <Text style={styles.heading}>Document Segments</Text>

          {Object.entries(segments).map(([type, value], i) => (
            <View key={i} style={{ marginBottom: 4 }}>
              <Text style={styles.subheading}>{type}</Text>

              {value.page_ranges.map((p, idx) => (
                <Text key={idx}>
                  Pages: {p.start} - {p.end}
                </Text>
              ))}
            </View>
          ))}
        </View>

      </Page>
    </Document>
  );
};

export default PdfDocument;
