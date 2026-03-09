import {
  Document,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import {
  METRIC_LABELS,
  METRIC_OPTIONS,
  type EvaluationData,
} from "@/lib/evaluation-schema";

type EvaluationDocumentProps = {
  evaluation: EvaluationData;
  studentSignature: string;
  timestamp: string;
};

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 11, fontFamily: "Helvetica" },
  title: { fontSize: 18, marginBottom: 12 },
  section: { marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  heading: { fontSize: 13, marginBottom: 6 },
  comments: { borderWidth: 1, borderColor: "#d1d5db", padding: 8 },
  signed: { marginTop: 18, borderTopWidth: 1, borderTopColor: "#d1d5db", paddingTop: 8 },
});

export function EvaluationDocument({
  evaluation,
  studentSignature,
  timestamp,
}: EvaluationDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Affective Domain Evaluation</Text>

        <View style={styles.section}>
          <Text style={styles.heading}>Program Information and Demographics</Text>
          <Text>Course: {evaluation.courseNumber}</Text>
          <Text>Date of Evaluation: {evaluation.dateOfEvaluation}</Text>
          <Text>Milestone: {evaluation.milestone}</Text>
          <Text>
            Student: {evaluation.studentFirstName} {evaluation.studentLastName}
          </Text>
          <Text>Email: {evaluation.studentEmail}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Professional and Behavioral Expectations</Text>
          {METRIC_OPTIONS.map((metricKey) => (
            <View key={metricKey} style={styles.row}>
              <Text>{METRIC_LABELS[metricKey]}</Text>
              <Text>{evaluation.metrics[metricKey]}/5</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.heading}>Faculty Comments</Text>
          <View style={styles.comments}>
            <Text>{evaluation.facultyComments}</Text>
          </View>
        </View>

        <View style={styles.signed}>
          <Text>
            Digitally Signed By: {studentSignature} on{" "}
            {new Date(timestamp).toLocaleString()}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
