import {
  Document,
  Image,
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
  studentComments?: string;
  timestamp: string;
  logoSrc?: string;
};

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 11, fontFamily: "Helvetica" },
  brandHeader: { marginBottom: 12, borderBottomWidth: 1, borderBottomColor: "#d1d5db", paddingBottom: 8 },
  logo: { width: 220, height: 48, marginBottom: 6 },
  institute: { fontSize: 10, color: "#334155", marginBottom: 3 },
  title: { fontSize: 18, marginBottom: 12 },
  section: { marginBottom: 10 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  heading: { fontSize: 13, marginBottom: 6 },
  note: { fontSize: 10, color: "#334155", marginBottom: 8 },
  comments: { borderWidth: 1, borderColor: "#d1d5db", padding: 8 },
  signed: { marginTop: 18, borderTopWidth: 1, borderTopColor: "#d1d5db", paddingTop: 8 },
});

export function EvaluationDocument({
  evaluation,
  studentSignature,
  studentComments,
  timestamp,
  logoSrc,
}: EvaluationDocumentProps) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.brandHeader}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <Image
            src={logoSrc ?? "/northwell-health-logo.png"}
            style={styles.logo}
          />
          <Text style={styles.institute}>
            Northwell Health Emergency Medical Institute
          </Text>
        </View>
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
          <Text style={styles.note}>
            Rate on a scale from 1 to 5. Ratings of 1-3 indicate the students
            needs improvement in this area.
          </Text>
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
        {studentComments?.trim() ? (
          <View style={styles.section}>
            <Text style={styles.heading}>Student Comments</Text>
            <View style={styles.comments}>
              <Text>{studentComments.trim()}</Text>
            </View>
          </View>
        ) : null}

        <View style={styles.signed}>
          <Text>
            Digitally Signed By: {studentSignature} on{" "}
            {new Date(timestamp).toLocaleString("en-US", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: true,
            })}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
