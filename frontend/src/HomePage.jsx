import { useNavigate } from "react-router-dom";
import { FaBook, FaYoutube, FaTasks, FaMicrophoneAlt } from "react-icons/fa";

export default function HomePage() {
    const navigate = useNavigate();

    const features = [
        {
            icon: <FaBook className="text-indigo-600 text-4xl" />,
            title: "AI Notes Generator",
            desc: "Upload typed or handwritten notes in any format. AI will summarize and enhance them instantly."
        },
        {
            icon: <FaYoutube className="text-red-500 text-4xl" />,
            title: "YouTube to Notes",
            desc: "Paste a YouTube link and get well-structured notes from its transcript."
        },
        {
            icon: <FaMicrophoneAlt className="text-green-500 text-4xl" />,
            title: "Podcast-style Audio",
            desc: "Turn your notes into engaging audio summaries you can listen to anywhere."
        },
        {
            icon: <FaTasks className="text-yellow-500 text-4xl" />,
            title: "Collaborative To-Do Lists",
            desc: "Share tasks with friends, track individual progress, and keep everyone on the same page."
        }
    ];

    return (
        <div className="bg-black min-h-screen flex flex-col">
            {/* Hero Section */}
            <section className=" text-white py-16 px-6 text-center">
                <h1 className="text-5xl font-bold mb-4 text-purple-600">MindCraftAI</h1>
                <p className="text-lg max-w-2xl mx-auto mb-6">
                    Learn smarter with AI — generate notes, create quizzes, listen to podcasts, and collaborate
                    on tasks, all in one platform.
                </p>
                <button
                    onClick={() => navigate("/signup")}
                    className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-purple-400 transition"
                >
                    Get Started Free
                </button>
            </section>

            {/* Features Section */}
            <section className="py-12 px-6 max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-10">What You Can Do with MindCraftAI</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((f, index) => (
                        <div
                            key={index}
                            className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
                        >
                            <div className="mb-4 flex justify-center">{f.icon}</div>
                            <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                            <p className="text-gray-600 text-sm">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="bg-black py-12 px-6">
                <h1 className="text-2xl font-bold text-center mb-8 text-purple-400">How It Works</h1>
                <ol className="max-w-4xl mx-auto space-y-6 text-white list-decimal list-inside">
                    <li>Sign up with your email or Google account.</li>
                    <li>Upload notes or paste a YouTube link.</li>
                    <li>AI summarizes content, creates quizzes, and generates audio.</li>
                    <li>Share and track tasks with your friends in real-time.</li>
                </ol>
            </section>

            {/* Footer */}
            <footer className="bg-gray-800 text-gray-300 py-6 text-center text-sm">
                © {new Date().getFullYear()} MindCraftAI. Built with ❤️
            </footer>
        </div>
    );
}
