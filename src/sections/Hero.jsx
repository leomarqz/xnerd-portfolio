import { ArrowRight, ChevronDown, Download, Github, Linkedin, Twitter} from "lucide-react";
import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton ";

const skills = [
    "AWS", "GCP", "Azure", "MPC",
    "Javascript", "Typescript", 
    "Node.js", "SQL", "Terraform", 
    "Git", "GitHub", "GitHub Actions", 
    "C#", "Docker", "bash", "Linux",
    "Python", "Windows"
];

export const Hero = ()=>{
    return (
        <section className="relative min-h-screen flex  items-center overflow-hidden">
            {/* Hero Bg */}
            <div className="absolute inset-0">
                <img 
                    src="/images/hero-bg.png" 
                    alt="Hero Background Image"
                    className="w-full h-full object-cover opacity-50"
                    />
            <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background"></div>
            </div> 

            {/* Green Dots */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(70)].map((_, index)=>(
                    <div 
                    key={index}
                        className="absolute w-1 h-1 rounded-full opacity-60"
                        style={{
                            backgroundColor: "#30C4A6",
                            left: `${Math.random() * 100}%`, 
                            top: `${Math.random() * 100}%`,
                            animation: `slow-drift ${15 + Math.random() * 25}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 5}s`
                        }}
                        >
                    </div>
                ))}
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Letf Column - Text Content */}
                    <div className="space-y-8 ">
                        <div className="animate-fade-in">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                Cloud Engineer · AWS Specialist!
                            </span>
                        </div>

                        {/* Headline */}
                        <div className="space-y-4">
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                                Architecting <span className="text-primary glow-text">scalable</span>
                                <br />
                                cloud solutions with
                                <br />
                                <span className="font-serif italic font-normal text-white">resilience.</span>
                            </h1>

                            <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                                Hi, <span className="italic font-bold">I'm Elmer Marquez</span> — a Cloud Engineer specializing in AWS and GCP. I design secure cloud architectures and automate infrastructure as code to ensure high availability and performance.
                            </p>

                        </div>

                        {/* CTAs 'Call To Action' */}
                        <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
                            <Button size="lg">
                                Contact Me <ArrowRight className="w-5 h-5" />
                            </Button>
                            <AnimatedBorderButton >
                                <Download /> Download CV
                            </AnimatedBorderButton>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                            <span className="text-sm text-muted-foreground">Follow me:</span>
                            {[
                                {icon: Github, href: "https://github.com/leomarqz", target: "_blank"},
                                {icon: Linkedin, href: "https://www.linkedin.com/in/leomarqz", target: "_blank"},
                                {icon: Twitter, href: "https://x.com/__leomarqz", target: "_blank"},
                            ].map((social, index)=>(
                                <a 
                                    key={index} 
                                    href={social.href}
                                    target={social.target}
                                    className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300" 
                                >
                                    {<social.icon className="w-5 h-5" />}
                                </a>
                            ))}
                        </div>
                    </div> {/*  space-y-8 */}

                    {/* Right Column - Profile Image */}
                    <div className="relative animate-fade-in animation-delay-300">
                        {/* Profile Image */}
                        <div className="relative max-w-md mx-auto">

                            <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />

                            <div className="relative glass rounded-3xl p-2 glow-border">
                                <img 
                                    src="/images/xnerd-io.png" 
                                    alt="xnerd-io - Elmer Marquez" 
                                    className="w-full h-min object-cover rounded-2xl"
                                    />

                                {/* Floating Badge */}
                                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-sm font-medium">Available for work</span>
                                    </div>
                                </div>

                                {/* Stats Badge */}
                                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-400">
                                    <div className="text-2xl font-bold text-primary">2+</div>
                                    <div className="text-xs text-muted-foreground">Years Exp.</div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                {/* Skills Section */}
                <div className="mt-20 animate-fade-in animation-delay-600">
                    <p className="text-sm text-muted-foreground mb-6 text-center">
                        Technologies I work with
                    </p>
                    <div className="relative overflow-hidden">
                        <div className="flex animate-marquee">
                            {[...skills, ...skills].map((skill, idx)=>(
                                <div 
                                    key={idx}
                                    className="shrink-0 px-8 py-4"    
                                >
                                    <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                                        {skill}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>

            {/* Scroll */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
               <a 
                    href="#about"
                    className="flex flex-col items-center gap-2 text-muted-foreground"
                >
                    <span className="text-xs uppercase tracking-wider">Scroll</span>
                    <ChevronDown className="w-6 h-6 animate-bounce" />
                </a>
            </div>

        </section>
    );
}