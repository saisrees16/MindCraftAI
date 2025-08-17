import { FaBook, FaYoutube, FaTasks, FaMicrophoneAlt, FaBrain, FaCoffee, FaClock, FaUsers, FaRocket, FaGraduationCap, FaLightbulb, FaFire, FaPencilAlt, FaFlask, FaCalculator, FaBullseye, FaAtom, FaChartLine, FaStar, FaPlay, FaArrowRight, FaQuoteLeft, FaTimes, FaCheck, FaUpload, FaDownload, FaShare, FaEdit, FaMagic } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function InteractiveFeatures({ theme = 'dark' }) {
    const [selectedFeature, setSelectedFeature] = useState(null);
    const [scrollY, setScrollY] = useState(0);
    const [timeOfDay, setTimeOfDay] = useState('');

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);

        // Determine time of day for personalized greeting
        const hour = new Date().getHours();
        if (hour < 6) setTimeOfDay('late-night');
        else if (hour < 12) setTimeOfDay('morning');
        else if (hour < 18) setTimeOfDay('afternoon');
        else if (hour < 22) setTimeOfDay('evening');
        else setTimeOfDay('night');

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Theme-based styles
    const isDark = theme === 'dark';

    const themeStyles = {
        // Background styles
        mainBg: isDark
            ? 'bg-gradient-to-b from-slate-950 via-purple-950/30 to-slate-950'
            : 'bg-gradient-to-b from-slate-50 via-purple-50 to-slate-100',

        // Text colors
        primaryText: isDark ? 'text-white' : 'text-slate-900',
        secondaryText: isDark ? 'text-gray-300' : 'text-slate-700',
        mutedText: isDark ? 'text-gray-400' : 'text-slate-600',

        // Card backgrounds
        cardBg: isDark
            ? 'bg-white/5 backdrop-blur-lg border border-white/10'
            : 'bg-white/80 backdrop-blur-lg border border-slate-200/50 shadow-lg',
        cardHover: isDark
            ? 'hover:border-purple-500/50 hover:bg-white/10'
            : 'hover:border-purple-400/50 hover:bg-white/90 hover:shadow-xl',

        // Gradient texts
        gradientText: isDark
            ? 'bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'
            : 'bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent',

        // Button styles
        primaryButton: isDark
            ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700'
            : 'bg-gradient-to-r from-cyan-600 to-purple-700 hover:from-cyan-700 hover:to-purple-800',

        // Modal styles
        modalBg: isDark
            ? 'bg-slate-900/95 backdrop-blur-2xl border border-white/20'
            : 'bg-white/95 backdrop-blur-2xl border border-slate-300/50',

        // Accent colors
        accent1: isDark ? 'text-cyan-400' : 'text-cyan-600',
        accent2: isDark ? 'text-purple-400' : 'text-purple-600',
        accent3: isDark ? 'text-pink-400' : 'text-pink-600',
    };

    const studentFeatures = [
        {
            id: 'smart-notes',
            icon: <FaBrain className={`${themeStyles.accent1} text-5xl group-hover:scale-110 transition-all duration-300`} />,
            title: "Smart Note Magic",
            desc: "Transform messy lecture notes into organized summaries. Works with handwriting, PDFs, photos - literally anything!",
            gradient: isDark ? "from-cyan-500/20 to-blue-500/20" : "from-cyan-100/80 to-blue-100/80",
            studentBenefit: "Save 3+ hours per study session",
            popularity: "Most loved by CS students",
            icon2: <FaFire className="text-orange-400" />,
            howTo: {
                title: "Master Smart Note Magic",
                steps: [
                    {
                        step: 1,
                        title: "Upload Your Content",
                        desc: "Drop your messy notes, PDFs, photos, or handwritten pages directly into MindCraft",
                        icon: <FaUpload className="text-cyan-400" />,
                        details: [
                            "Supports PDFs, images, handwritten notes",
                            "Drag & drop interface",
                            "Bulk upload for multiple files",
                            "Works with phone photos of whiteboards"
                        ]
                    },
                    {
                        step: 2,
                        title: "AI Analyzes & Organizes",
                        desc: "Our AI reads through everything and identifies key concepts, definitions, and relationships",
                        icon: <FaBrain className="text-purple-400" />,
                        details: [
                            "OCR for handwritten content",
                            "Concept extraction and categorization",
                            "Relationship mapping between topics",
                            "Automatic highlighting of key points"
                        ]
                    },
                    {
                        step: 3,
                        title: "Generate Study Materials",
                        desc: "Get clean summaries, flashcards, mind maps, and practice questions instantly",
                        icon: <FaMagic className="text-pink-400" />,
                        details: [
                            "Clean, organized summaries",
                            "Interactive flashcards",
                            "Visual mind maps",
                            "Auto-generated practice questions"
                        ]
                    },
                    {
                        step: 4,
                        title: "Study & Review",
                        desc: "Use your perfectly organized materials across all devices, anywhere, anytime",
                        icon: <FaCheck className="text-green-400" />,
                        details: [
                            "Cross-device synchronization",
                            "Offline access capability",
                            "Progress tracking",
                            "Spaced repetition scheduling"
                        ]
                    }
                ],
                tips: [
                    "Take photos of whiteboards immediately after class",
                    "Upload lecture slides before the AI processes them",
                    "Use the voice note feature during live lectures",
                    "Tag your notes by subject for better organization"
                ],
                videoUrl: "https://example.com/smart-notes-demo"
            }
        },
        {
            id: 'youtube-study',
            icon: <FaYoutube className="text-red-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "YouTube → Study Guide",
            desc: "Those 2-hour Khan Academy videos? Get the key points in minutes. Perfect for last-minute review sessions.",
            gradient: isDark ? "from-red-500/20 to-pink-500/20" : "from-red-100/80 to-pink-100/80",
            studentBenefit: "Turn any video into study material",
            popularity: "Growing fast with Med students",
            icon2: <FaChartLine className="text-green-400" />,
            howTo: {
                title: "YouTube to Study Guide Mastery",
                steps: [
                    {
                        step: 1,
                        title: "Paste Video Link",
                        desc: "Simply copy and paste any YouTube video URL into MindCraft",
                        icon: <FaYoutube className="text-red-400" />,
                        details: [
                            "Works with any public YouTube video",
                            "Supports playlists for bulk processing",
                            "Automatic language detection",
                            "Works with educational channels like Khan Academy, Crash Course"
                        ]
                    },
                    {
                        step: 2,
                        title: "AI Transcription & Analysis",
                        desc: "Advanced AI extracts audio, transcribes speech, and identifies key learning points",
                        icon: <FaBrain className="text-purple-400" />,
                        details: [
                            "High-accuracy speech recognition",
                            "Identifies main concepts and subtopics",
                            "Filters out filler words and tangents",
                            "Extracts timestamps for important sections"
                        ]
                    },
                    {
                        step: 3,
                        title: "Generate Study Materials",
                        desc: "Create summaries, flashcards, and quizzes from the video content",
                        icon: <FaEdit className="text-cyan-400" />,
                        details: [
                            "Bullet-point summaries by topic",
                            "Key term definitions and explanations",
                            "Practice questions with answers",
                            "Visual diagrams when applicable"
                        ]
                    },
                    {
                        step: 4,
                        title: "Review & Study",
                        desc: "Study the condensed material and link back to specific video sections when needed",
                        icon: <FaPlay className="text-green-400" />,
                        details: [
                            "Click to jump to video timestamps",
                            "Mark sections for re-watching",
                            "Export notes to other formats",
                            "Share with study groups"
                        ]
                    }
                ],
                tips: [
                    "Speed up long lectures to 1.5x or 2x before processing",
                    "Use chapter timestamps if available in the video",
                    "Process series of videos on the same topic together",
                    "Review the AI summary while watching for better retention"
                ],
                videoUrl: "https://example.com/youtube-guide-demo"
            }
        },
        {
            id: 'podcast-buddy',
            icon: <FaMicrophoneAlt className="text-green-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "Podcast Study Buddy",
            desc: "Listen to your notes while commuting, working out, or doing chores. Multi-task your way to better grades!",
            gradient: isDark ? "from-green-500/20 to-emerald-500/20" : "from-green-100/80 to-emerald-100/80",
            studentBenefit: "Study anywhere, anytime",
            popularity: "Perfect for busy schedules",
            icon2: <FaClock className="text-blue-400" />,
            howTo: {
                title: "Podcast Study Buddy Setup",
                steps: [
                    {
                        step: 1,
                        title: "Select Your Study Material",
                        desc: "Choose any notes, summaries, or study guides you've created in MindCraft",
                        icon: <FaBook className="text-blue-400" />,
                        details: [
                            "Works with all your uploaded content",
                            "Combine multiple topics into one podcast",
                            "Select specific chapters or sections",
                            "Choose difficulty level for explanations"
                        ]
                    },
                    {
                        step: 2,
                        title: "Customize Audio Settings",
                        desc: "Pick your preferred voice, speed, and study focus areas",
                        icon: <FaMicrophoneAlt className="text-green-400" />,
                        details: [
                            "Multiple voice options (male/female, accents)",
                            "Adjustable playback speed (0.5x to 2x)",
                            "Add background music or white noise",
                            "Set focus: review, deep dive, or quick recap"
                        ]
                    },
                    {
                        step: 3,
                        title: "Generate Your Podcast",
                        desc: "AI creates a personalized audio study session with natural explanations",
                        icon: <FaMagic className="text-purple-400" />,
                        details: [
                            "Natural, conversational explanations",
                            "Built-in review and repetition",
                            "Smooth transitions between topics",
                            "Includes self-assessment questions"
                        ]
                    },
                    {
                        step: 4,
                        title: "Listen & Learn",
                        desc: "Download or stream your personal study podcast anywhere, anytime",
                        icon: <FaDownload className="text-pink-400" />,
                        details: [
                            "Download for offline listening",
                            "Stream on any device",
                            "Resume from where you left off",
                            "Track your listening progress"
                        ]
                    }
                ],
                tips: [
                    "Listen during workouts for better retention",
                    "Use during commutes to maximize study time",
                    "Play at 1.5x speed once familiar with content",
                    "Create different podcasts for different subjects"
                ],
                videoUrl: "https://example.com/podcast-buddy-demo"
            }
        },
        {
            id: 'squad-planner',
            icon: <FaTasks className="text-yellow-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "Squad Study Planner",
            desc: "Coordinate group projects, share deadlines, and keep everyone accountable. No more 'I forgot' excuses!",
            gradient: isDark ? "from-yellow-500/20 to-orange-500/20" : "from-yellow-100/80 to-orange-100/80",
            studentBenefit: "Never miss a deadline again",
            popularity: "Group project game-changer",
            icon2: <FaUsers className={themeStyles.accent2} />,
            howTo: {
                title: "Squad Study Planner Guide",
                steps: [
                    {
                        step: 1,
                        title: "Create Your Study Squad",
                        desc: "Invite classmates via email or share a simple join code",
                        icon: <FaUsers className="text-yellow-400" />,
                        details: [
                            "Send invites via email or SMS",
                            "Share join codes in class groups",
                            "Set group permissions and roles",
                            "Import contact lists from social media"
                        ]
                    },
                    {
                        step: 2,
                        title: "Set Up Group Projects",
                        desc: "Create project boards with tasks, deadlines, and assigned responsibilities",
                        icon: <FaTasks className="text-orange-400" />,
                        details: [
                            "Visual kanban-style project boards",
                            "Assign tasks to specific members",
                            "Set deadlines and priority levels",
                            "Upload project resources and files"
                        ]
                    },
                    {
                        step: 3,
                        title: "Track Progress Together",
                        desc: "Monitor everyone's progress, share updates, and keep each other accountable",
                        icon: <FaChartLine className="text-green-400" />,
                        details: [
                            "Real-time progress tracking",
                            "Automatic reminder notifications",
                            "Group chat and discussion threads",
                            "Visual progress indicators"
                        ]
                    },
                    {
                        step: 4,
                        title: "Share Resources & Celebrate",
                        desc: "Share notes, celebrate milestones, and support each other's success",
                        icon: <FaShare className="text-purple-400" />,
                        details: [
                            "Share study materials instantly",
                            "Group study session scheduling",
                            "Achievement badges and celebrations",
                            "Peer feedback and support system"
                        ]
                    }
                ],
                tips: [
                    "Set up weekly check-ins for accountability",
                    "Use the group chat for quick questions",
                    "Share your best study materials with the group",
                    "Create friendly competitions for motivation"
                ],
                videoUrl: "https://example.com/squad-planner-demo"
            }
        }
    ];

    const handleFeatureClick = (feature) => {
        setSelectedFeature(feature);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedFeature(null);
        document.body.style.overflow = 'unset';
    };

    return (
        <div className={`${themeStyles.mainBg} pt-10 min-h-screen relative overflow-hidden`}>
            {/* Features Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold ${themeStyles.gradientText} mb-6`}>
                            Your Study Arsenal
                        </h2>
                        <p className={`${themeStyles.mutedText} text-lg max-w-2xl mx-auto mb-8`}>
                            Tools designed by students, for students. Click any feature to see how it works!
                        </p>
                        <div className={`inline-flex items-center gap-2 ${isDark ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-300' : 'bg-cyan-100/80 border border-cyan-400/50 text-cyan-700'} rounded-full px-4 py-2`}>
                            <FaLightbulb className="text-sm" />
                            <span className="text-sm font-medium">Click any card to learn how to use it</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {studentFeatures.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative cursor-pointer"
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onClick={() => handleFeatureClick(feature)}
                            >
                                {/* Glowing border effect */}
                                <div className={`absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-0 group-hover:opacity-${isDark ? '75' : '40'} transition duration-500`} />

                                <div className={`relative bg-gradient-to-br ${feature.gradient} ${themeStyles.cardBg} ${themeStyles.cardHover} rounded-3xl p-8 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2`}>
                                    {/* Header with icon and popularity */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className={`p-4 ${isDark ? 'bg-black/50 group-hover:bg-black/70' : 'bg-white/70 group-hover:bg-white/90'} rounded-2xl backdrop-blur-sm transition-colors duration-300`}>
                                            {feature.icon}
                                        </div>
                                        <div className={`flex items-center gap-2 text-xs ${themeStyles.mutedText} ${isDark ? 'bg-white/10' : 'bg-black/10'} rounded-full px-3 py-1`}>
                                            {feature.icon2}
                                            <span>{feature.popularity}</span>
                                        </div>
                                    </div>

                                    <h3 className={`font-bold text-2xl mb-3 ${themeStyles.primaryText} group-hover:opacity-90 transition-colors duration-300`}>
                                        {feature.title}
                                    </h3>
                                    <p className={`${themeStyles.secondaryText} mb-4 leading-relaxed group-hover:opacity-90 transition-colors duration-300`}>
                                        {feature.desc}
                                    </p>

                                    {/* Student benefit callout */}
                                    <div className={`${isDark
                                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30'
                                        : 'bg-gradient-to-r from-cyan-100/60 to-purple-100/60 border border-cyan-300/50'} rounded-xl p-3 mt-4`}>
                                        <div className={`flex items-center gap-2 ${themeStyles.accent1} font-medium text-sm`}>
                                            <FaBullseye className="text-xs" />
                                            {feature.studentBenefit}
                                        </div>
                                    </div>

                                    {/* Click indicator */}
                                    <div className={`flex items-center justify-center gap-2 mt-4 pt-4 border-t ${isDark ? 'border-white/10' : 'border-slate-300/30'} ${themeStyles.accent2} text-sm font-medium opacity-60 group-hover:opacity-100 transition-opacity duration-300`}>
                                        <span>Click to see how it works</span>
                                        <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform duration-300" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Modal for How-To Instructions */}
            {selectedFeature && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className={`absolute inset-0 ${isDark ? 'bg-black/80' : 'bg-slate-900/70'} backdrop-blur-sm`}
                        onClick={closeModal}
                    />

                    {/* Modal Content */}
                    <div className={`relative ${themeStyles.modalBg} rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl`}>
                        {/* Header */}
                        <div className={`sticky top-0 ${themeStyles.modalBg} border-b ${isDark ? 'border-white/10' : 'border-slate-300/30'} p-6 rounded-t-3xl`}>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 ${isDark ? 'bg-white/10' : 'bg-slate-100'} rounded-2xl`}>
                                        {selectedFeature.icon}
                                    </div>
                                    <div>
                                        <h2 className={`text-2xl md:text-3xl font-bold ${themeStyles.primaryText}`}>
                                            {selectedFeature.howTo.title}
                                        </h2>
                                        <p className={`${themeStyles.mutedText} text-sm mt-1`}>
                                            Step-by-step guide to master this feature
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className={`p-2 rounded-xl ${isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'} ${themeStyles.mutedText} hover:${themeStyles.primaryText} transition-colors duration-200`}
                                >
                                    <FaTimes className="text-xl" />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            {/* Steps */}
                            <div className="space-y-8">
                                {selectedFeature.howTo.steps.map((step, index) => (
                                    <div key={index} className="group">
                                        <div className="flex gap-6">
                                            {/* Step number and icon */}
                                            <div className="flex flex-col items-center">
                                                <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl text-white font-bold text-lg shadow-lg">
                                                    {step.step}
                                                </div>
                                                {index < selectedFeature.howTo.steps.length - 1 && (
                                                    <div className={`w-0.5 h-16 ${isDark ? 'bg-white/20' : 'bg-slate-300/50'} mt-4`} />
                                                )}
                                            </div>

                                            {/* Step content */}
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className={`text-2xl ${step.icon.props.className}`}>
                                                        {step.icon}
                                                    </div>
                                                    <h3 className={`text-xl font-bold ${themeStyles.primaryText}`}>
                                                        {step.title}
                                                    </h3>
                                                </div>

                                                <p className={`${themeStyles.secondaryText} mb-4 leading-relaxed`}>
                                                    {step.desc}
                                                </p>

                                                {/* Detailed features */}
                                                <div className={`${themeStyles.cardBg} rounded-2xl p-4`}>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                        {step.details.map((detail, detailIndex) => (
                                                            <div key={detailIndex} className={`flex items-center gap-2 ${themeStyles.mutedText} text-sm`}>
                                                                <FaCheck className="text-green-400 text-xs flex-shrink-0" />
                                                                <span>{detail}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pro Tips Section */}
                            <div className={`mt-12 p-6 ${isDark
                                ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20'
                                : 'bg-gradient-to-r from-purple-100/60 to-pink-100/60 border border-purple-300/30'} rounded-2xl`}>
                                <div className="flex items-center gap-3 mb-4">
                                    <FaLightbulb className="text-yellow-400 text-2xl" />
                                    <h3 className={`text-xl font-bold ${themeStyles.primaryText}`}>Pro Tips</h3>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {selectedFeature.howTo.tips.map((tip, tipIndex) => (
                                        <div key={tipIndex} className={`flex items-start gap-3 ${themeStyles.secondaryText} text-sm`}>
                                            <FaStar className="text-yellow-400 text-xs mt-1 flex-shrink-0" />
                                            <span>{tip}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-white/10">
                                <button className={`flex-1 ${themeStyles.primaryButton} text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2`}>
                                    <FaRocket />
                                    Try This Feature Now
                                </button>
                                <button className={`${themeStyles.accent2} border ${isDark ? 'border-purple-500/50 hover:bg-purple-500/10' : 'border-purple-400/50 hover:bg-purple-50'} px-6 py-3 rounded-xl font-semibold transition-colors duration-300 flex items-center justify-center gap-2`}>
                                    <FaPlay />
                                    Watch Demo
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}