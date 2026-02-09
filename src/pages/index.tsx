import Head from "next/head";
import Dashboard from "../components/Dashboard";

export default function Home() {
    return (
    <>
        <Head>
            <title>Task manager</title>
        </Head>
    <main className="min-h-screen bg-gray-50 p-8">
        <Dashboard />
    </main>
    </>
);
}
