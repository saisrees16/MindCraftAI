import { FaBook, FaYoutube, FaTasks, FaMicrophoneAlt, FaBrain, FaCoffee, FaClock, FaUsers, FaRocket, FaGraduationCap, FaLightbulb, FaFire, FaPencilAlt, FaFlask, FaCalculator, FaBullseye, FaAtom, FaChartLine, FaStar, FaPlay, FaArrowRight, FaQuoteLeft } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function StudentMindCraftLanding({ theme = 'dark' }) {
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

    const getGreeting = () => {
        const greetings = {
            'late-night': 'Pulling an all-nighter?',
            'morning': 'Rise & grind, scholar!',
            'afternoon': 'Afternoon study session?',
            'evening': 'Evening cramming time?',
            'night': 'Night owl studying?'
        };
        return greetings[timeOfDay] || 'Ready to ace it?';
    };

    const handleGetStarted = () => {
        alert('Let\'s get you started on your academic journey!');
    };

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

        // Floating elements
        floatingOpacity: isDark ? 'opacity-20' : 'opacity-10',
        floatingColor: isDark ? 'text-purple-300' : 'text-purple-600',

        // Special backgrounds
        statsBg: isDark ? 'bg-white/5' : 'bg-white/60',
        footerBg: isDark ? 'bg-black/80' : 'bg-slate-900/90',
        footerBorder: isDark ? 'border-purple-500/20' : 'border-slate-300/50',

        // Accent colors
        accent1: isDark ? 'text-cyan-400' : 'text-cyan-600',
        accent2: isDark ? 'text-purple-400' : 'text-purple-600',
        accent3: isDark ? 'text-pink-400' : 'text-pink-600',
    };

    const studentFeatures = [
        {
            icon: <FaBrain className={`${themeStyles.accent1} text-5xl group-hover:scale-110 transition-all duration-300`} />,
            title: "Smart Note Magic",
            desc: "Transform messy lecture notes into organized summaries. Works with handwriting, PDFs, photos - literally anything!",
            gradient: isDark ? "from-cyan-500/20 to-blue-500/20" : "from-cyan-100/80 to-blue-100/80",
            studentBenefit: "Save 3+ hours per study session",
            popularity: "Most loved by CS students",
            icon2: <FaFire className="text-orange-400" />
        },
        {
            icon: <FaYoutube className="text-red-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "YouTube → Study Guide",
            desc: "Those 2-hour Khan Academy videos? Get the key points in minutes. Perfect for last-minute review sessions.",
            gradient: isDark ? "from-red-500/20 to-pink-500/20" : "from-red-100/80 to-pink-100/80",
            studentBenefit: "Turn any video into study material",
            popularity: "Growing fast with Med students",
            icon2: <FaChartLine className="text-green-400" />
        },
        {
            icon: <FaMicrophoneAlt className="text-green-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "Podcast Study Buddy",
            desc: "Listen to your notes while commuting, working out, or doing chores. Multi-task your way to better grades!",
            gradient: isDark ? "from-green-500/20 to-emerald-500/20" : "from-green-100/80 to-emerald-100/80",
            studentBenefit: "Study anywhere, anytime",
            popularity: "Perfect for busy schedules",
            icon2: <FaClock className="text-blue-400" />
        },
        {
            icon: <FaTasks className="text-yellow-400 text-5xl group-hover:scale-110 transition-all duration-300" />,
            title: "Squad Study Planner",
            desc: "Coordinate group projects, share deadlines, and keep everyone accountable. No more 'I forgot' excuses!",
            gradient: isDark ? "from-yellow-500/20 to-orange-500/20" : "from-yellow-100/80 to-orange-100/80",
            studentBenefit: "Never miss a deadline again",
            popularity: "Group project game-changer",
            icon2: <FaUsers className={themeStyles.accent2} />
        }
    ];

    // Study-themed floating elements
    const StudyElement = ({ icon, size, x, y, rotation, speed, delay = 0 }) => (
        <div
            className={`absolute ${themeStyles.floatingOpacity} pointer-events-none select-none ${themeStyles.floatingColor}`}
            style={{
                fontSize: `${size}px`,
                left: `${x}%`,
                top: `${y}%`,
                transform: `rotate(${rotation + scrollY * speed}deg) translateZ(0)`,
                transition: 'transform 0.1s ease-out',
                animationDelay: `${delay}s`
            }}
        >
            {icon}
        </div>
    );

    const studentTestimonials = [
        { name: "Sarah M.", year: "Junior", major: "Biology", quote: "Saved my GPA this semester", rating: 5 },
        { name: "Alex K.", year: "Sophomore", major: "Computer Science", quote: "Finally, studying doesn't feel like torture!", rating: 5 },
        { name: "Maya P.", year: "Senior", major: "Psychology", quote: "Wish I had this freshman year", rating: 5 }
    ];

    const studyStats = [
        { value: "87%", label: "Better Grades", icon: <FaChartLine /> },
        { value: "4.2hrs", label: "Time Saved Daily", icon: <FaClock /> },
        { value: "92%", label: "Less Stress", icon: <FaBrain /> },
        { value: "15k+", label: "Happy Students", icon: <FaUsers /> }
    ];

    return (
        <div className={`${themeStyles.mainBg} pt-5 min-h-screen relative overflow-hidden`}>


            {/* Hero Section with Student Vibe */}
            <section className="relative py-20 px-6 text-center min-h-screen flex items-center justify-center">
                {/* Glowing orbs - adjusted for themes */}
                <div className={`absolute top-20 left-20 w-80 h-80 ${isDark
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20'
                    : 'bg-gradient-to-r from-cyan-200/40 to-purple-200/40'} rounded-full blur-3xl animate-pulse`} />
                <div className={`absolute bottom-20 right-20 w-96 h-96 ${isDark
                    ? 'bg-gradient-to-r from-purple-500/15 to-pink-500/15'
                    : 'bg-gradient-to-r from-purple-200/30 to-pink-200/30'} rounded-full blur-3xl animate-pulse`}
                     style={{ animationDelay: '1s' }} />

                <div className="relative z-10 max-w-5xl">
                    {/* Time-based greeting */}
                    <div className={`mb-6 inline-flex items-center gap-2 ${themeStyles.cardBg} rounded-full px-6 py-2 ${themeStyles.accent2} font-medium`}>
                        <FaClock className="text-sm" />
                        {getGreeting()}
                    </div>

                    <div className="mb-8 relative">
                        <h1 className={`text-6xl md:text-8xl font-black mb-4 ${themeStyles.gradientText} leading-tight`}>
                            MindCraftAI
                        </h1>
                        <div className={`text-lg md:text-xl ${themeStyles.accent2} font-medium tracking-wide`}>
                            Where Students Become Study Legends
                        </div>
                    </div>

                    <p className={`text-xl md:text-2xl max-w-4xl mx-auto mb-12 ${themeStyles.secondaryText} leading-relaxed`}>
                        Stop drowning in notes and start <span className={`${themeStyles.accent1} font-bold`}>dominating your courses</span>.
                        AI that actually gets the student struggle and makes studying feel like a superpower.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button
                            onClick={handleGetStarted}
                            className={`group relative ${themeStyles.primaryButton} text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 flex items-center gap-3`}
                        >
                            <span className="relative z-10">Start</span>
                            <FaClock className="text-xl group-hover:rotate-12 transition-transform duration-300" />
                        </button>
                        <button className={`group ${themeStyles.accent2} hover:opacity-80 font-semibold text-lg px-8 py-4 border ${isDark ? 'border-purple-500/50 hover:border-purple-400 hover:bg-purple-500/10' : 'border-purple-300 hover:border-purple-500 hover:bg-purple-50'} rounded-2xl transition-all duration-300 flex items-center gap-3`}>
                            <FaPlay className="text-sm group-hover:scale-110 transition-transform duration-300" />
                            Watch Demo
                        </button>
                    </div>
                </div>
            </section>

            {/* Study Stats Section */}
            <section className="relative py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {studyStats.map((stat, index) => (
                            <div key={index} className="text-center group">
                                <div className={`${themeStyles.cardBg} ${themeStyles.cardHover} rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-1`}>
                                    <div className={`${themeStyles.accent2} text-2xl mb-2 flex justify-center`}>
                                        {stat.icon}
                                    </div>
                                    <div className={`text-3xl font-bold ${themeStyles.primaryText} mb-2`}>{stat.value}</div>
                                    <div className={`${themeStyles.mutedText} text-sm`}>{stat.label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold ${themeStyles.gradientText} mb-6`}>
                            Your Study Arsenal
                        </h2>
                        <p className={`${themeStyles.mutedText} text-lg max-w-2xl mx-auto`}>
                            Tools designed by students, for students. No fluff, just results.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {studentFeatures.map((feature, index) => (
                            <div
                                key={index}
                                className="group relative"
                                style={{ animationDelay: `${index * 0.1}s` }}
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
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Student Testimonials */}
            <section className="relative py-20 px-6">
                <div className={`absolute inset-0 ${isDark
                    ? 'bg-gradient-to-b from-transparent via-purple-900/10 to-transparent'
                    : 'bg-gradient-to-b from-transparent via-purple-100/30 to-transparent'}`} />

                <div className="relative max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-bold ${themeStyles.gradientText} mb-4`}>
                            Real Students, Real Results
                        </h2>
                        <p className={`${themeStyles.mutedText} text-lg`}>See what your fellow students are saying</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {studentTestimonials.map((testimonial, index) => (
                            <div key={index} className="group">
                                <div className={`${themeStyles.cardBg} ${themeStyles.cardHover} rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-2`}>
                                    <div className="flex items-center gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <FaStar key={i} className="text-yellow-400 text-sm" />
                                        ))}
                                    </div>

                                    <div className={`${themeStyles.accent2} mb-4`}>
                                        <FaQuoteLeft className="text-2xl opacity-50" />
                                    </div>

                                    <p className={`${themeStyles.primaryText} text-lg mb-6 leading-relaxed`}>
                                        "{testimonial.quote}"
                                    </p>

                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {testimonial.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className={`${themeStyles.primaryText} font-medium`}>{testimonial.name}</div>
                                            <div className={`${themeStyles.mutedText} text-sm`}>{testimonial.year} • {testimonial.major}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="relative py-20 px-6">
                <div className="relative max-w-6xl mx-auto">
                    <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 ${themeStyles.gradientText}`}>
                        From Chaos to A+ in 4 Steps
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                step: 1,
                                title: "Sign Up & Dive In",
                                desc: "Quick signup with email or Google. No credit card, no hassle.",
                                icon: <FaRocket />
                            },
                            {
                                step: 2,
                                title: "Upload Your Mess",
                                desc: "Notes, PDFs, YouTube links, voice recordings - throw it all at us.",
                                icon: <FaBook />
                            },
                            {
                                step: 3,
                                title: "AI Works Magic",
                                desc: "Watch as chaos becomes organized summaries, quizzes, and audio.",
                                icon: <FaBrain />
                            },
                            {
                                step: 4,
                                title: "Ace Your Exams",
                                desc: "Study smarter, collaborate better, and watch your grades soar.",
                                icon: <FaGraduationCap />
                            }
                        ].map((step, index) => (
                            <div key={index} className="relative group">
                                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl mx-auto mb-6 text-white font-bold text-xl shadow-lg group-hover:shadow-purple-500/50 transition-all duration-300 transform group-hover:scale-110">
                                    {step.step}
                                </div>

                                <div className="text-center mb-4">
                                    <div className={`${themeStyles.accent2} text-3xl mb-3 flex justify-center`}>
                                        {step.icon}
                                    </div>
                                    <h3 className={`text-xl font-bold ${themeStyles.primaryText} mb-3`}>{step.title}</h3>
                                </div>

                                <div className={`${themeStyles.cardBg} ${themeStyles.cardHover} rounded-2xl p-6 text-center transition-all duration-300 transform group-hover:-translate-y-1`}>
                                    <p className={`${themeStyles.secondaryText} leading-relaxed group-hover:opacity-90 transition-colors duration-300`}>
                                        {step.desc}
                                    </p>
                                </div>

                                {/* Connection arrow */}
                                {index < 3 && (
                                    <div className={`hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r ${isDark ? 'from-purple-500/50' : 'from-purple-400/50'} to-transparent transform translate-x-4`}>
                                        <FaArrowRight className={`absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 ${isDark ? 'text-purple-500/50' : 'text-purple-400/50'}`} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="relative py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className={`${isDark
                        ? 'bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30'
                        : 'bg-gradient-to-br from-purple-100/80 to-pink-100/80 border border-purple-300/50'} backdrop-blur-2xl rounded-3xl p-12 relative overflow-hidden`}>
                        <div className={`absolute inset-0 ${isDark
                            ? 'bg-gradient-to-r from-purple-600/10 via-transparent to-pink-600/10'
                            : 'bg-gradient-to-r from-purple-200/30 via-transparent to-pink-200/30'}`} />

                        <div className="relative z-10">
                            <div className="flex justify-center mb-6">
                                <div className={`flex items-center gap-2 ${isDark
                                    ? 'bg-green-500/20 border border-green-500/30 text-green-300'
                                    : 'bg-green-100/80 border border-green-400/50 text-green-700'} rounded-full px-4 py-2`}>
                                    <FaFire className="text-sm" />
                                    <span className="text-sm font-medium">Join the Study Revolution</span>
                                </div>
                            </div>

                            <h3 className={`text-3xl md:text-4xl font-bold ${themeStyles.primaryText} mb-6`}>
                                Ready to Transform Your Learning Game?
                            </h3>
                            <p className={`${themeStyles.secondaryText} text-lg mb-8 max-w-2xl mx-auto`}>
                                Join thousands of students who've already upgraded their study game.
                                Your future self will thank you.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <button
                                    onClick={handleGetStarted}
                                    className={`group relative ${themeStyles.primaryButton} text-white px-10 py-4 rounded-2xl font-bold text-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 flex items-center gap-3`}
                                >
                                    <span className="relative z-10">Start Your Journey</span>
                                    <FaRocket className="group-hover:rotate-12 transition-transform duration-300" />
                                </button>

                                <div className={`flex items-center gap-2 ${themeStyles.mutedText} text-sm`}>
                                    <FaClock className="text-green-500" />
                                    <span>Free forever • No credit card needed</span>
                                </div>
                            </div>

                            {/* Trust indicators */}
                            <div className={`flex flex-wrap justify-center items-center gap-6 mt-8 pt-6 border-t ${isDark ? 'border-white/10' : 'border-slate-300/50'} text-sm ${themeStyles.mutedText}`}>
                                <div className="flex items-center gap-2">
                                    <FaUsers className="text-green-500" />
                                    <span>15,000+ students trust us</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaStar className="text-yellow-500" />
                                    <span>4.9/5 average rating</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaGraduationCap className="text-blue-500" />
                                    <span>500+ universities</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}