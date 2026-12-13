import ProfileHeader from "@/components/ProfileHeader";
import HomeTabs from "@/components/HomeTabs";
import { getAllProjects } from "@/lib/api";

export default function Home() {
  const projects = getAllProjects();

  return (
    <>
      <ProfileHeader />
      <div className="mx-auto w-full max-w-6xl px-5 pb-8 sm:px-8 sm:pb-12">
        <HomeTabs projects={projects} />
      </div>
    </>
  );
}
