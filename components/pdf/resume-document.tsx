import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';

// Register fonts if needed
// Font.register({ family: 'Inter', src: '...' }); 

const createStyles = (customization: any) => StyleSheet.create({
    page: {
        padding: customization.margins || '20mm',
        fontFamily: customization.fontFamily.split(',')[0] || 'Helvetica',
        fontSize: parseInt(customization.fontSize) || 10,
        lineHeight: parseFloat(customization.lineHeight) || 1.2,
        color: '#000',
    },
    section: {
        marginBottom: parseInt(customization.sectionSpacing) || 15,
    },
    header: {
        borderBottomWidth: 2,
        borderBottomColor: '#000',
        paddingBottom: 5,
        marginBottom: 10,
        textAlign: 'center',
    },
    name: {
        fontSize: (parseInt(customization.fontSize) || 10) * 2,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    contact: {
        fontSize: (parseInt(customization.fontSize) || 10) * 0.9,
        marginTop: 2,
    },
    sectionTitle: {
        fontSize: (parseInt(customization.fontSize) || 10) * 1.2,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        borderBottomWidth: 1,
        borderBottomColor: '#ccc',
        marginBottom: 5,
        marginTop: 10,
    },
    itemTitle: {
        fontWeight: 'bold',
        fontSize: parseInt(customization.fontSize) || 10,
    },
    itemSubTitle: {
        fontStyle: 'italic',
        fontSize: (parseInt(customization.fontSize) || 10) * 0.9,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    content: {
        marginTop: 3,
    }
});

export const ResumeDocument = ({ data, customization }: { data: any, customization: any }) => {
    const styles = createStyles(customization);
    const { personal, experience, education, skills, projects } = data;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.name}>{personal.fullName}</Text>
                    <Text style={styles.contact}>
                        {personal.email} | {personal.mobile} | {personal.address}
                    </Text>
                </View>

                {/* Summary */}
                {personal.about && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Professional Summary</Text>
                        <Text style={styles.content}>{personal.about}</Text>
                    </View>
                )}

                {/* Experience */}
                {experience?.length > 0 && experience[0].company && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Work Experience</Text>
                        {experience.map((exp: any, i: number) => (
                            <View key={i} style={{ marginBottom: 8 }}>
                                <View style={styles.row}>
                                    <Text style={styles.itemTitle}>{exp.position}</Text>
                                    <Text style={styles.itemSubTitle}>{exp.startDate} - {exp.endDate}</Text>
                                </View>
                                <Text style={styles.itemSubTitle}>{exp.company}</Text>
                                <Text style={styles.content}>{exp.description}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Skills */}
                {skills?.length > 0 && skills[0].skills && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Technical Skills</Text>
                        {skills.map((s: any, i: number) => (
                            <Text key={i} style={styles.content}>
                                <Text style={{ fontWeight: 'bold' }}>{s.category}: </Text>
                                {s.skills}
                            </Text>
                        ))}
                    </View>
                )}

                {/* Education */}
                {education?.length > 0 && education[0].institution && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Education</Text>
                        {education.map((edu: any, i: number) => (
                            <View key={i} style={{ marginBottom: 5 }}>
                                <View style={styles.row}>
                                    <Text style={styles.itemTitle}>{edu.degree} in {edu.field}</Text>
                                    <Text style={styles.itemSubTitle}>{edu.graduationDate}</Text>
                                </View>
                                <Text style={styles.itemSubTitle}>{edu.institution}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </Page>
        </Document>
    );
};
