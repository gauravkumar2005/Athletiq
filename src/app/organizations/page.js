import OrganizationHero from "../../components/organizations/OrganizationHero";
import OrganizationFeatures from "../../components/organizations/OrganizationFeatures";
import OrganizationWorkflow from "../../components/organizations/OrganizationWorkflow";

export default function OrganizationPage() {
  return (
    <main>
      <OrganizationHero />
      <OrganizationFeatures />
      <OrganizationWorkflow />
    </main>
  );
}
