import { Document, Page, Text, View, StyleSheet, pdf, Link } from '@react-pdf/renderer'
import { getOvingsformBeskrivelse } from '../data/config'

const colors = {
  navy: '#222038',
  orange: '#E8761D',
  beige: '#F5F0E8',
  text: '#333333',
  textLight: '#666666',
  white: '#FFFFFF',
  mint: '#8ECAC0',
}

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontFamily: 'Helvetica',
    fontSize: 11,
    color: colors.text,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    paddingBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: colors.navy,
  },
  logo: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    color: colors.navy,
    letterSpacing: 1,
  },
  logoSub: {
    fontSize: 7,
    color: colors.textLight,
    marginTop: 2,
  },
  badge: {
    backgroundColor: colors.navy,
    color: colors.white,
    padding: '4 10',
    borderRadius: 3,
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    color: colors.navy,
    marginBottom: 6,
  },
  ovingsform: {
    fontSize: 11,
    color: colors.orange,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 4,
  },
  ovingsformDesc: {
    fontSize: 10,
    color: colors.textLight,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold',
    color: colors.navy,
    marginBottom: 6,
    marginTop: 18,
  },
  scenarioBox: {
    backgroundColor: colors.beige,
    padding: 14,
    borderRadius: 4,
    marginBottom: 4,
  },
  scenarioText: {
    fontSize: 11,
    lineHeight: 1.6,
    fontStyle: 'italic',
  },
  body: {
    fontSize: 11,
    lineHeight: 1.6,
  },
  listItem: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  bullet: {
    width: 16,
    fontSize: 11,
    color: colors.orange,
    fontFamily: 'Helvetica-Bold',
  },
  listText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 1.6,
  },
  tipBox: {
    flexDirection: 'row',
    backgroundColor: '#F0F9F7',
    padding: 10,
    borderRadius: 4,
    marginBottom: 4,
    borderLeftWidth: 3,
    borderLeftColor: colors.mint,
  },
  tipText: {
    fontSize: 10,
    lineHeight: 1.5,
    color: colors.text,
    flex: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 50,
    right: 50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#E5E5E5',
    paddingTop: 10,
  },
  footerText: {
    fontSize: 8,
    color: colors.textLight,
  },
})

function ExercisePDF({ exercise }) {
  const ovingsformDesc = getOvingsformBeskrivelse(exercise.ovingsform)

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>DSB</Text>
            <Text style={styles.logoSub}>Direktoratet for samfunnssikkerhet og beredskap</Text>
          </View>
          <Text style={styles.badge}>BEREDSKAPSØVELSE</Text>
        </View>

        <Text style={styles.title}>{exercise.tittel}</Text>
        <Text style={styles.ovingsform}>{exercise.ovingsform}</Text>
        <Text style={styles.ovingsformDesc}>{ovingsformDesc}</Text>

        <Text style={styles.sectionTitle}>Scenario</Text>
        <View style={styles.scenarioBox}>
          <Text style={styles.scenarioText}>{exercise.scenario}</Text>
        </View>

        <Text style={styles.sectionTitle}>Aktivitet</Text>
        <Text style={styles.body}>{exercise.aktivitet}</Text>

        <Text style={styles.sectionTitle}>Refleksjonsspørsmål</Text>
        {exercise.refleksjon.map((q, i) => (
          <View style={styles.listItem} key={i}>
            <Text style={styles.bullet}>{i + 1}.</Text>
            <Text style={styles.listText}>{q}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Tips</Text>
        {exercise.tips.map((tip, i) => (
          <View style={styles.tipBox} key={i}>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>Generert fra dsb.no/ovelse</Text>
          <Text style={styles.footerText}>Direktoratet for samfunnssikkerhet og beredskap</Text>
        </View>
      </Page>
    </Document>
  )
}

export async function downloadPDF(exercise) {
  const blob = await pdf(<ExercisePDF exercise={exercise} />).toBlob()
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `beredskapsovelse-${exercise.tema}.pdf`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
