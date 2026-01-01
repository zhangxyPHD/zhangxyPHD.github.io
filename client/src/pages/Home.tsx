import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone, ExternalLink, Download, Users, BookOpen, FlaskConical } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "url(/images/hero-background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/40 backdrop-blur-sm"></div>
        <div className="container relative z-10 py-24 md:py-32">
          <div className="max-w-4xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground leading-tight">
              Xiangyu Zhang
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-foreground/90 font-medium">
              Ph.D. Researcher in Fluid Dynamics
            </p>
            <p className="text-lg md:text-xl mb-8 text-foreground/80 max-w-2xl">
              City University of Hong Kong
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg">
                <FlaskConical className="h-5 w-5 text-primary" />
                <span className="font-mono text-sm text-foreground">Droplet Dynamics</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg">
                <FlaskConical className="h-5 w-5 text-primary" />
                <span className="font-mono text-sm text-foreground">Bubble Flow</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg">
                <FlaskConical className="h-5 w-5 text-primary" />
                <span className="font-mono text-sm text-foreground">Two-Phase Flow</span>
              </div>
            </div>
            <p className="text-base md:text-lg text-foreground/80 leading-relaxed max-w-3xl mb-8">
              My research focuses on the fundamental understanding of droplet-bubble two-phase flow phenomena, 
              combining experimental investigation with computational modeling to advance knowledge in multiphase 
              fluid dynamics. Through high-speed imaging, numerical simulation, and theoretical analysis, I explore 
              the complex interactions between liquid droplets and gas bubbles in various flow regimes.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => document.querySelector("#research")?.scrollIntoView({ behavior: "smooth" })}
                className="font-semibold"
              >
                Explore Research
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="font-semibold"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Research Section */}
      <section id="research" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Research Focus</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
              Investigating the fundamental mechanisms of multiphase flow through experimental and computational approaches.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img src="/images/research-1.png" alt="Bubble dynamics" className="w-full h-full object-cover" />
                  </div>
                  <CardTitle className="text-2xl">Bubble Dynamics in Multiphase Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Investigating bubble formation, growth, coalescence, and breakup mechanisms in various flow conditions. 
                    Using advanced imaging techniques and computational fluid dynamics to understand bubble behavior.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img src="/images/research-2.jpg" alt="Droplet dynamics" className="w-full h-full object-cover" />
                  </div>
                  <CardTitle className="text-2xl">Droplet Formation and Interaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Exploring droplet generation, collision, and coalescence phenomena in gas-liquid systems. 
                    Developing predictive models for droplet size distribution and studying surface tension effects.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img src="/images/research-3.png" alt="CFD simulation" className="w-full h-full object-cover" />
                  </div>
                  <CardTitle className="text-2xl">Computational Fluid Dynamics Modeling</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Developing and validating advanced CFD models for two-phase flow simulation. Implementing 
                    interface tracking methods and turbulence modeling algorithms.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img src="/images/research-4.jpg" alt="Flow visualization" className="w-full h-full object-cover" />
                  </div>
                  <CardTitle className="text-2xl">Experimental Flow Visualization</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Utilizing high-speed imaging, particle image velocimetry (PIV), and laser-induced fluorescence 
                    techniques to visualize and quantify flow structures.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Publications</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Selected peer-reviewed publications in fluid dynamics and multiphase flow.
            </p>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img src="/images/research-1.png" alt="Publication" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Experimental Investigation of Bubble Coalescence in Turbulent Two-Phase Flow
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-semibold">X. Zhang</span>, J. Li, M. Wang, Y. Chen
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        This study presents a comprehensive experimental investigation of bubble coalescence phenomena 
                        in turbulent gas-liquid flow using high-speed imaging and advanced image processing techniques.
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono">
                          International Journal of Multiphase Flow
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full font-mono">
                          2024
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img src="/images/research-2.jpg" alt="Publication" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Numerical Simulation of Droplet Dynamics in Microfluidic Devices
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-semibold">X. Zhang</span>, R. Kumar, S. Park
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        A novel computational framework for simulating droplet generation and manipulation in microfluidic 
                        systems is developed with excellent agreement with experimental observations.
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono">
                          Physics of Fluids
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full font-mono">
                          2023
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img src="/images/research-3.png" alt="Publication" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Machine Learning Approaches for Predicting Flow Regime Transitions
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        T. Liu, <span className="font-semibold">X. Zhang</span>, H. Zhang, Q. Wu
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        Machine learning algorithms to predict flow regime transitions in gas-liquid systems with high accuracy.
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono">
                          Chemical Engineering Science
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full font-mono">
                          2023
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img src="/images/research-4.jpg" alt="Publication" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Advanced PIV Techniques for Measuring Velocity Fields in Bubbly Flows
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-semibold">X. Zhang</span>, A. Martinez, K. Tanaka
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        Enhanced particle image velocimetry methodology to accurately measure velocity fields in dense bubbly flows.
                      </CardDescription>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono">
                          Experiments in Fluids
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full font-mono">
                          2022
                        </span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-32 bg-secondary/20">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Research Team</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Collaborative researchers working on multiphase flow dynamics.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { name: "Dr. Xiangyu Zhang", role: "Principal Investigator", desc: "Ph.D. in Mechanical Engineering, specializing in droplet-bubble two-phase flow dynamics." },
                { name: "Dr. Jing Li", role: "Postdoctoral Researcher", desc: "Expert in high-speed imaging and flow visualization techniques." },
                { name: "Ming Wang", role: "Ph.D. Candidate", desc: "Researching computational fluid dynamics modeling of multiphase systems." },
                { name: "Yue Chen", role: "Ph.D. Candidate", desc: "Investigating droplet formation and coalescence in microfluidic devices." },
                { name: "Sarah Johnson", role: "Visiting Scholar", desc: "Collaborating on machine learning applications in flow pattern recognition." },
                { name: "Takeshi Yamamoto", role: "Research Assistant", desc: "Supporting experimental setup and data collection." },
              ].map((member, idx) => (
                <Card key={idx} className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                  <CardHeader>
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                      <Users className="h-16 w-16 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{member.name}</CardTitle>
                    <CardDescription className="font-mono text-sm">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">{member.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Public Materials Section */}
      <section id="materials" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Public Materials</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Open-access resources, datasets, and educational materials for the research community.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { icon: Download, title: "Experimental Dataset: Bubble Coalescence", desc: "High-speed imaging data of bubble coalescence events in turbulent flow." },
                { icon: BookOpen, title: "Lecture Notes: Multiphase Flow Fundamentals", desc: "Comprehensive lecture notes covering the fundamentals of multiphase flow." },
                { icon: Download, title: "CFD Simulation Code: Droplet Tracking", desc: "Open-source implementation of Lagrangian particle tracking for droplet dynamics." },
                { icon: BookOpen, title: "Tutorial: PIV Data Processing", desc: "Step-by-step tutorial on processing particle image velocimetry data." },
              ].map((material, idx) => {
                const Icon = material.icon;
                return (
                  <Card key={idx} className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">{material.title}</CardTitle>
                          <CardDescription className="text-base leading-relaxed">{material.desc}</CardDescription>
                          <Button variant="outline" className="mt-4" size="sm">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-secondary/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Contact</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Get in touch for research collaboration, academic inquiries, or general questions.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl mb-6">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Email</p>
                      <a href="mailto:xiangyu.zhang@cityu.edu.hk" className="text-primary hover:underline font-mono text-sm">
                        xiangyu.zhang@cityu.edu.hk
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <p className="text-muted-foreground font-mono text-sm">+852 3442 XXXX</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Office</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        Department of Mechanical Engineering<br />
                        City University of Hong Kong<br />
                        Tat Chee Avenue, Kowloon<br />
                        Hong Kong SAR
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl mb-6">Academic Profiles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {["Google Scholar", "ResearchGate", "ORCID", "LinkedIn"].map((profile) => (
                    <Button key={profile} variant="outline" className="w-full justify-start" size="lg">
                      <ExternalLink className="h-5 w-5 mr-3" />
                      {profile}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card className="mt-8 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Office Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Monday - Friday:</span> 10:00 AM - 12:00 PM, 2:00 PM - 4:00 PM<br />
                  Please email in advance to schedule a meeting. Virtual meetings via Zoom are also available.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-secondary/20">
        <div className="container">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">© 2024 Dr. Xiangyu Zhang. All rights reserved.</p>
            <p>Department of Mechanical Engineering, City University of Hong Kong</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
