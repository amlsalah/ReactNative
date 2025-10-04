import { SafeAreaView, ScrollView, StyleSheet } from "react-native";
import ProfileHeader from "../components/ProfileHeader";
import InfoCard from "../components/InfoCard";
import Section from "../components/Section";
import ProgressBar from "../components/ProgressBar";
import ExtraSkills from "../components/ExtraSkills";

export default function App() {
  return (  
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Section */}
        <ProfileHeader />

        {/* Info Section */}
        <InfoCard />

        {/* Languages Section */}
        <Section title="Languages">
          <ProgressBar label="Arabic" percent={0.9} />
          <ProgressBar label="English" percent={0.8} />
          <ProgressBar label="Spanish" percent={0.6} />
          <ProgressBar label="German" percent={0.4} />
        </Section>

        {/* Skills Section */}
        <Section title="Skills">
          <ProgressBar label="HTML" percent={0.9} />
          <ProgressBar label="CSS" percent={0.85} />
          <ProgressBar label="JavaScript" percent={0.7} />
          <ProgressBar label="React Native" percent={0.6} />
        </Section>

        {/* Extra Skills */}
        <ExtraSkills />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111", 
  },
});