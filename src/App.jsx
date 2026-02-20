import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BarChart3,
    MessageSquare,
    Mic2,
    Cpu,
    Mail,
    Users,
    CheckCircle2,
    Menu,
    X,
    Phone,
    Globe,
    Zap
} from 'lucide-react';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'}`} style={{ position: 'fixed', top: 0, width: '100%', zIndex: 50 }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src="/corecxailogo.png" alt="CoreCX.ai Logo" style={{ height: '40px', width: 'auto' }} />
                    <span style={{ fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'var(--font-heading)', color: 'var(--primary)' }}>CoreCX.ai</span>
                </div>

                <div className="desktop-nav">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#solutions">Solutions</a>
                    <a href="#about">About</a>
                    <a href="#contact" className="cta-button">Connect Now</a>
                </div>

                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="mobile-toggle">
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

const Hero = () => {
    return (
        <section id="home" style={{ padding: '160px 0 100px', position: 'relative', overflow: 'hidden' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(197, 160, 89, 0.15)', borderRadius: '99px', color: 'var(--primary)', fontWeight: '600', fontSize: '0.875rem', marginBottom: '20px' }}>
                        <Zap size={16} /> AI-Powered Customer Experience
                    </div>
                    <h1 style={{ fontSize: '3.5rem', lineHeight: '1.1', marginBottom: '24px' }}>
                        Transform Your <span className="gradient-text">Customer Journey</span> with Intelligence
                    </h1>
                    <p style={{ fontSize: '1.25rem', color: 'var(--muted-foreground)', marginBottom: '40px', maxWidth: '540px' }}>
                        CoreCX.ai leverages advanced AI and Speech Analytics to empower agents, automate workflows, and deliver exceptional customer experiences in real-time.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <a href="#contact" className="cta-button-main">Schedule Demo</a>
                        <a href="#services" className="secondary-button-main">Explore Services</a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-image-container"
                    style={{ position: 'relative' }}
                >
                    <div style={{
                        width: '100%',
                        aspectRatio: '1',
                        background: 'linear-gradient(135deg, rgba(107, 45, 92, 0.15), rgba(197, 160, 89, 0.15))',
                        borderRadius: '2rem',
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            style={{ width: '80%', height: '80%', background: 'var(--card)', borderRadius: '1rem', padding: '20px', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                                <div style={{ width: '120px', height: '10px', background: 'var(--muted)', borderRadius: '5px' }}></div>
                                <div style={{ width: '40px', height: '10px', background: 'var(--primary)', borderRadius: '5px' }}></div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--muted)' }}></div>
                                        <div style={{ flex: 1, height: '8px', background: 'var(--muted)', borderRadius: '4px' }}></div>
                                    </div>
                                ))}
                            </div>
                            <div style={{ marginTop: '30px', padding: '15px', background: 'rgba(197, 160, 89, 0.1)', borderRadius: '8px', border: '1px solid rgba(197, 160, 89, 0.2)' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 'bold' }}>AI Insight: Real-time sentiment is positive</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const Services = () => {
    const services = [
        {
            icon: <Mic2 size={32} />,
            title: "Real-time Speech-to-Text",
            description: "Convert customer interactions into actionable data instantly with industry-leading accuracy."
        },
        {
            icon: <BarChart3 size={32} />,
            title: "Speech Analytics",
            description: "Uncover hidden patterns and insights from 100% of your customer calls automatically."
        },
        {
            icon: <Users size={32} />,
            title: "Real Time Agent Assist",
            description: "Give your agents superpowers with real-time cues, knowledge base lookups, and next-best-action guidance."
        },
        {
            icon: <MessageSquare size={32} />,
            title: "Virtual Assistants",
            description: "NLU-driven conversational AI that handles routine queries intelligently across all channels."
        },
        {
            icon: <Globe size={32} />,
            title: "Digital Transformation",
            description: "Seamlessly transition your legacy communications to modern, cloud-powered CX infrastructures."
        },
        {
            icon: <Cpu size={32} />,
            title: "Unified Collaboration",
            description: "Integrate Avaya, Microsoft Teams, and custom applications into a single, cohesive ecosystem."
        }
    ];

    return (
        <section id="services" className="section-padding" style={{ background: 'var(--muted)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem' }}>Our <span className="gradient-text">Solutions</span></h2>
                    <p style={{ color: 'var(--muted-foreground)', maxWidth: '600px', margin: '0 auto' }}>
                        We provide complete, sophisticated solutions to ensure communication between you and your customers operates smoothly.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            style={{ background: 'var(--card)', padding: '40px', borderRadius: '20px', boxShadow: 'var(--shadow)', border: '1px solid var(--border)' }}
                        >
                            <div style={{ color: 'var(--primary)', marginBottom: '20px' }}>{service.icon}</div>
                            <h3 style={{ marginBottom: '15px' }}>{service.title}</h3>
                            <p style={{ color: 'var(--muted-foreground)', fontSize: '0.95rem' }}>{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const About = () => {
    return (
        <section id="about" className="section-padding">
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>The Intelligence Behind <span className="gradient-text">Excellence</span></h2>
                    <p style={{ marginBottom: '20px' }}>
                        CoreCX.ai represents the convergence of "Core" infrastructure and "Customer Experience" intelligence. We help organizations build safe, scalable, and efficient communication networks.
                    </p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '40px' }}>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(197, 160, 89, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <CheckCircle2 color="var(--primary)" />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '4px' }}>Our Mission</h4>
                                <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>To be a client-oriented enterprise that exceeds customer expectations through innovation and reliability.</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(197, 160, 89, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                <CheckCircle2 color="var(--accent)" />
                            </div>
                            <div>
                                <h4 style={{ marginBottom: '4px' }}>Our Vision</h4>
                                <p style={{ fontSize: '0.9rem', color: 'var(--muted-foreground)' }}>To empower businesses with AI solutions that make human interactions more meaningful and efficient.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ position: 'relative' }}>
                    <div style={{ width: '100%', height: '400px', background: 'url("https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800") center/cover', borderRadius: '30px' }}></div>
                    <div style={{ position: 'absolute', bottom: '-30px', left: '-30px', background: 'var(--primary)', color: 'var(--muted)', padding: '30px', borderRadius: '20px', boxShadow: 'var(--shadow-xl)', zIndex: 10 }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>100+</div>
                        <div style={{ fontSize: '0.8rem' }}>Projects Delivered</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="section-padding" style={{ background: 'var(--muted)', color: 'var(--foreground)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Ready to <span style={{ color: 'var(--accent)' }}>Upgrade</span> Your CX?</h2>
                        <p style={{ color: 'var(--muted-foreground)', marginBottom: '40px' }}>
                            Contact us today to learn more about our AI-based solutions and services. Our team is ready to help you transform your customer support.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <Mail size={20} color="var(--primary)" />
                                <span>info@corecx.ai</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <Phone size={20} color="var(--primary)" />
                                <span>+65 96538072</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <Globe size={20} color="var(--primary)" />
                                <span>Singapore HQ | Global Presence</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ background: 'rgba(255, 255, 255, 0.05)', padding: '40px', borderRadius: '24px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <input type="text" placeholder="Name" />
                                <input type="email" placeholder="Email" />
                            </div>
                            <select defaultValue="Select Solution">
                                <option disabled>Select Solution</option>
                                <option>Speech Analytics</option>
                                <option>Virtual Assistant</option>
                                <option>Digital Transformation</option>
                            </select>
                            <textarea placeholder="Message" rows="4"></textarea>
                            <button type="submit" style={{ background: 'var(--primary)', color: 'var(--muted)', padding: '14px', borderRadius: '8px', fontWeight: 'bold' }}>Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer style={{ padding: '60px 0 30px', borderTop: '1px solid var(--border)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src="/corecxailogo.png" alt="CoreCX.ai" style={{ height: '30px' }} />
                        <span style={{ fontWeight: 'bold' }}>CoreCX.ai</span>
                    </div>
                    <div style={{ display: 'flex', gap: '30px' }}>
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                    <p style={{ color: 'var(--muted-foreground)', fontSize: '0.875rem' }}>
                        © {new Date().getFullYear()} CoreCX.ai. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

function App() {
    return (
        <div className="app">
            <Navbar />
            <Hero />
            <Services />
            <About />
            <Contact />
            <Footer />
        </div>
    )
}

export default App
