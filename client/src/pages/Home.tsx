/* 
Design: Scientific Minimalism with Fluid Dynamics
All sections follow asymmetric layouts with diagonal dividers
Typography hierarchy: Space Grotesk (headings), IBM Plex Sans (body), JetBrains Mono (technical)
*/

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
        {/* Overlay for better text readability */}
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
              the complex interactions between liquid droplets and gas bubbles in various flow regimes, with applications 
              ranging from industrial processes to environmental systems.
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
      <section
        id="research"
        className="py-20 md:py-32 diagonal-divider bg-secondary/30"
        style={{
          backgroundImage: "url(/images/research-hero.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Research Focus</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
              Investigating the fundamental mechanisms of multiphase flow through experimental and computational approaches.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Research Area 1 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="/images/research-1.png"
                      alt="Bubble dynamics research"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl">Bubble Dynamics in Multiphase Flow</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Investigating bubble formation, growth, coalescence, and breakup mechanisms in various flow conditions. 
                    Using advanced imaging techniques and computational fluid dynamics to understand bubble behavior in 
                    complex geometries and under different pressure and temperature conditions.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Research Area 2 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="/images/research-2.jpg"
                      alt="Droplet dynamics research"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl">Droplet Formation and Interaction</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Exploring droplet generation, collision, and coalescence phenomena in gas-liquid systems. 
                    Developing predictive models for droplet size distribution and studying the effects of surface 
                    tension, viscosity, and external forces on droplet behavior in industrial applications.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Research Area 3 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="/images/research-3.png"
                      alt="CFD simulation research"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl">Computational Fluid Dynamics Modeling</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Developing and validating advanced CFD models for two-phase flow simulation. Implementing 
                    interface tracking methods, turbulence modeling, and heat/mass transfer algorithms to accurately 
                    predict flow behavior in complex engineering systems.
                  </CardDescription>
                </CardContent>
              </Card>

              {/* Research Area 4 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <img
                      src="/images/research-4.jpg"
                      alt="Flow visualization research"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-2xl">Experimental Flow Visualization</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    Utilizing high-speed imaging, particle image velocimetry (PIV), and laser-induced fluorescence 
                    techniques to visualize and quantify flow structures. Developing novel experimental methods to 
                    capture transient phenomena in multiphase systems.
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
              {/* Publication 1 */}
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src="/images/research-1.png"
                        alt="Publication thumbnail"
                        className="w-full h-full object-cover"
                      />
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
                        The results reveal critical insights into the mechanisms governing bubble interaction and provide 
                        validation data for numerical models.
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

              {/* Publication 2 */}
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src="/images/research-2.jpg"
                        alt="Publication thumbnail"
                        className="w-full h-full object-cover"
                      />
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
                        systems is developed. The model incorporates surface tension effects, contact angle dynamics, and 
                        channel geometry influences, demonstrating excellent agreement with experimental observations.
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

              {/* Publication 3 */}
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src="/images/research-3.png"
                        alt="Publication thumbnail"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Machine Learning Approaches for Predicting Flow Regime Transitions in Two-Phase Systems
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        T. Liu, <span className="font-semibold">X. Zhang</span>, H. Zhang, Q. Wu
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        This work introduces machine learning algorithms to predict flow regime transitions in gas-liquid 
                        systems. By training on extensive experimental datasets, the models achieve high accuracy in 
                        identifying flow patterns and transition boundaries, offering practical tools for industrial applications.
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

              {/* Publication 4 */}
              <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                      <img
                        src="/images/research-4.jpg"
                        alt="Publication thumbnail"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        Advanced PIV Techniques for Measuring Velocity Fields in Bubbly Flows
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mb-3">
                        <span className="font-semibold">X. Zhang</span>, A. Martinez, K. Tanaka
                      </p>
                      <CardDescription className="text-base leading-relaxed">
                        An enhanced particle image velocimetry methodology is developed to accurately measure velocity 
                        fields in dense bubbly flows. The technique addresses challenges related to bubble interference 
                        and provides high-resolution flow field data for model validation.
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
      <section
        id="team"
        className="py-20 md:py-32 diagonal-divider bg-secondary/20"
        style={{
          backgroundImage: "url(/images/team-pattern.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "soft-light",
        }}
      >
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Research Team</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Collaborative researchers working on multiphase flow dynamics.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Team Member 1 - Principal Investigator */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Dr. Xiangyu Zhang</CardTitle>
                  <CardDescription className="font-mono text-sm">Principal Investigator</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Ph.D. in Mechanical Engineering, specializing in droplet-bubble two-phase flow dynamics. 
                    Research interests include experimental fluid mechanics and computational modeling.
                  </p>
                </CardContent>
              </Card>

              {/* Team Member 2 */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Dr. Jing Li</CardTitle>
                  <CardDescription className="font-mono text-sm">Postdoctoral Researcher</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Expert in high-speed imaging and flow visualization techniques. Focuses on bubble dynamics 
                    in turbulent flows and development of advanced measurement methodologies.
                  </p>
                </CardContent>
              </Card>

              {/* Team Member 3 */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Ming Wang</CardTitle>
                  <CardDescription className="font-mono text-sm">Ph.D. Candidate</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Researching computational fluid dynamics modeling of multiphase systems. Developing 
                    numerical algorithms for interface tracking and turbulence simulation.
                  </p>
                </CardContent>
              </Card>

              {/* Team Member 4 */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Yue Chen</CardTitle>
                  <CardDescription className="font-mono text-sm">Ph.D. Candidate</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Investigating droplet formation and coalescence in microfluidic devices. Combines 
                    experimental work with theoretical analysis of interfacial phenomena.
                  </p>
                </CardContent>
              </Card>

              {/* Team Member 5 */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Sarah Johnson</CardTitle>
                  <CardDescription className="font-mono text-sm">Visiting Scholar</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Collaborating on machine learning applications in flow pattern recognition. 
                    Brings expertise in data science and artificial intelligence to fluid dynamics research.
                  </p>
                </CardContent>
              </Card>

              {/* Team Member 6 */}
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50">
                <CardHeader>
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                    <Users className="h-16 w-16 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Takeshi Yamamoto</CardTitle>
                  <CardDescription className="font-mono text-sm">Research Assistant</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Supporting experimental setup and data collection. Assists in maintaining laboratory 
                    equipment and conducting preliminary flow visualization experiments.
                  </p>
                </CardContent>
              </Card>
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
              {/* Material 1 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Download className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Experimental Dataset: Bubble Coalescence</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        High-speed imaging data of bubble coalescence events in turbulent flow. Includes raw 
                        images, processed data, and analysis scripts. Dataset contains over 5,000 coalescence 
                        events captured at 10,000 fps.
                      </CardDescription>
                      <Button variant="outline" className="mt-4" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download (2.3 GB)
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Material 2 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Lecture Notes: Multiphase Flow Fundamentals</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        Comprehensive lecture notes covering the fundamentals of multiphase flow, including 
                        flow regimes, interfacial phenomena, and modeling approaches. Suitable for graduate-level 
                        courses in fluid mechanics.
                      </CardDescription>
                      <Button variant="outline" className="mt-4" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Online
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Material 3 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Download className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">CFD Simulation Code: Droplet Tracking</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        Open-source implementation of Lagrangian particle tracking for droplet dynamics simulation. 
                        Written in Python with detailed documentation and example cases. Compatible with OpenFOAM 
                        and ANSYS Fluent.
                      </CardDescription>
                      <Button variant="outline" className="mt-4" size="sm">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        GitHub Repository
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Material 4 */}
              <Card className="border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">Tutorial: PIV Data Processing</CardTitle>
                      <CardDescription className="text-base leading-relaxed">
                        Step-by-step tutorial on processing particle image velocimetry data for two-phase flows. 
                        Covers image preprocessing, cross-correlation algorithms, and post-processing techniques 
                        with MATLAB and Python examples.
                      </CardDescription>
                      <Button variant="outline" className="mt-4" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 md:py-32 diagonal-divider bg-secondary/30"
        style={{
          backgroundImage: "url(/images/contact-visual.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Contact</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Get in touch for research collaboration, academic inquiries, or general questions.
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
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
                      <a
                        href="mailto:xiangyu.zhang@cityu.edu.hk"
                        className="text-primary hover:underline font-mono text-sm"
                      >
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

              {/* Quick Links */}
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl mb-6">Academic Profiles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <ExternalLink className="h-5 w-5 mr-3" />
                    Google Scholar
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <ExternalLink className="h-5 w-5 mr-3" />
                    ResearchGate
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <ExternalLink className="h-5 w-5 mr-3" />
                    ORCID
                  </Button>
                  <Button variant="outline" className="w-full justify-start" size="lg">
                    <ExternalLink className="h-5 w-5 mr-3" />
                    LinkedIn
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Office Hours */}
            <Card className="mt-8 border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Office Hours</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Monday - Friday:</span> 10:00 AM - 12:00 PM, 2:00 PM - 4:00 PM<br />
                  Please email in advance to schedule a meeting. Virtual meetings via Zoom are also available 
                  for remote collaborators and prospective students.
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
