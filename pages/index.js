import Head from "next/head";
import AIResumeBuilderSomali from "../components/AIResumeBuilderSomali";

export default function Home() {
  return (
    <>
      <Head>
        <title>Dhise CV AI Soomaali</title>
      </Head>
      <main className="p-6">
        <AIResumeBuilderSomali />
      </main>
    </>
  );
}