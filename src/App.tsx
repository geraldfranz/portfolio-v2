import AppLayout from "@/components/layout/AppLayout";
import AboutSection from "@/sections/AboutSection";
import ContactSection from "@/sections/ContactSection";
import ExperienceSection from "@/sections/ExperienceSection";
import ProjectsSection from "@/sections/ProjectsSection";

function App() {
  return (
    <AppLayout>
      {(theme) => (
        <>
          <AboutSection theme={theme} />
          <ExperienceSection />
          <ProjectsSection />
          <ContactSection />
        </>
      )}
    </AppLayout>
  );
}

export default App;
