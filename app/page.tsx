"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Globe,
  Mic,
  MapPin,
  MessageCircle,
  Scale,
  FileText,
  Users,
  Phone,
  CheckCircle,
  Star,
  ArrowRight,
  Menu,
  X,
  Send,
  Video,
  MoreVertical,
} from "lucide-react"
import { useState } from "react"

export default function ChanakyaAILandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Scale className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">Chanakya AI</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
                Testimonials
              </a>
              {/* <Button variant="outline" size="sm">
                Login
              </Button> */}
              <Button
  size="lg"
  className="text-lg px-8 py-6 group"
  onClick={() => window.open("https://nyaygpt.vercel.app", "_blank")}
>
  Start Free
  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
</Button>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-4">
                <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </a>
                <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
                  How It Works
                </a>
                <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">
                  Testimonials
                </a>
                <div className="flex space-x-2 pt-2">
                  {/* <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    Login
                  </Button> */}
                 <Button
  size="sm"
  className="flex-1"
  onClick={() => window.open("https://nyaygpt.vercel.app", "_blank")}
>
  Get Started
</Button>

                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-card to-background">
        <div className="absolute inset-0 bg-[url('/subtle-legal-scales-pattern.jpg')] opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge variant="secondary" className="w-fit">
                  🚀 Now Available in 40+ Languages
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance leading-tight">
                  Justice Made Simple with <span className="text-primary">Chanakya AI</span>
                </h1>
                <p className="text-xl text-muted-foreground text-pretty max-w-2xl">
                  Your multilingual AI legal assistant, empowering rural and urban citizens with easy legal access. Get
                  instant legal guidance in your preferred language.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
               <Button
  size="lg"
  className="text-lg px-8 py-6 group"
  onClick={() => window.open("https://nyaygpt.vercel.app", "_blank")}
>
  Start Free
  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
</Button>

                {/* <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
                  <Phone className="mr-2 h-5 w-5" />
                  Talk to AI Now
                </Button> */}
              </div>

              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>Free to start</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>No legal jargon</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>24/7 available</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="/modern-lady-justice-statue-with-ai-elements.jpg"
                  alt="Lady Justice with AI elements"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Powerful AI Legal Assistant</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Experience the future of legal assistance with our comprehensive AI-powered platform designed for
              everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Multilingual Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Available in 40+ languages for rural & urban users. Get legal help in your preferred language with
                  accurate translations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <Mic className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">Voice + Call Assistant</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Talk directly or request a call with legal support. Natural voice interaction makes legal help
                  accessible to everyone.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Nearby Police & Advocates</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Instantly locate nearest police stations and advocates. Connect with local legal professionals when
                  you need them most.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <MessageCircle className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl">WhatsApp Integration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Get legal help directly on WhatsApp chat. Convenient access through the platform you already use
                  daily.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* WhatsApp Chat Features Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
           <Button
  variant="outline"
  size="lg"
  className="bg-transparent"
  onClick={() => window.open("https://nyaygpt.vercel.app", "_blank")}
>
  Try on Web
  <ArrowRight className="ml-2 h-4 w-4" />
</Button>

            <Button
  size="lg"
  className="bg-green-600 hover:bg-green-700 text-white"
  onClick={() => window.open("https://wa.me/ais/1435183977724162?s=5", "_blank")}
>
  <MessageCircle className="mr-2 h-4 w-4" />
  Connect on WhatsApp
</Button>

          </div>

          {/* Interactive Chat Demo */}
          <div className="max-w-2xl mx-auto mb-16">
            <Card className="p-6 space-y-4">
              {/* User Question */}
              <div className="flex justify-end">
                <div className="bg-primary text-primary-foreground rounded-2xl px-4 py-2 max-w-xs">
                  <p className="text-sm">RTI kaise file karun?</p>
                </div>
                <Avatar className="ml-3 w-8 h-8">
                  <AvatarFallback className="bg-accent text-accent-foreground text-xs">U</AvatarFallback>
                </Avatar>
              </div>

              {/* AI Response */}
              <div className="flex">
                <div className="bg-primary/10 rounded-lg p-1 mr-3 w-8 h-8 flex items-center justify-center">
                  <Scale className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted rounded-2xl px-4 py-3 max-w-md">
                  <p className="text-sm text-foreground">
                    RTI ke liye ek simple application banaiye... main aapko sample form aur najdeek ke RTI office ka
                    location bata deta hoon.
                  </p>
                </div>
              </div>

              {/* Input Field */}
              <div className="flex gap-2 pt-4">
                <input
                  type="text"
                  placeholder="Type your legal question..."
                  className="flex-1 bg-background border border-border rounded-lg px-4 py-2 text-foreground placeholder-muted-foreground text-sm"
                />
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl sm:text-5xl font-bold text-balance">Chat Anytime on WhatsApp</h2>
                <p className="text-xl text-muted-foreground text-pretty">
                  Access Chanakya AI directly through WhatsApp. No app downloads, no registrations. Just start chatting
                  and get instant legal help in your preferred language.
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-lg">24/7 availability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Voice message support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Document sharing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Instant responses</span>
                </div>
              </div>

             <Button
  size="lg"
  className="bg-green-600 hover:bg-green-700 text-white"
  onClick={() => window.open("https://wa.me/ais/1435183977724162?s=5", "_blank")}
>
  <MessageCircle className="mr-2 h-5 w-5" />
  Start WhatsApp Chat
</Button>

            </div>

            {/* Right Content - WhatsApp Mockup */}
            <div className="relative">
              <Card className="max-w-sm mx-auto shadow-2xl overflow-hidden">
                {/* Phone Header */}
                <div className="bg-green-600 px-4 py-3 flex items-center justify-between text-white">
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-accent text-accent-foreground text-xs">CA</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">Chanakya AI</p>
                      <p className="text-xs text-green-100">Online</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Video className="h-4 w-4" />
                    <Phone className="h-4 w-4" />
                    <MoreVertical className="h-4 w-4" />
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="bg-card px-4 py-6 space-y-4 min-h-[300px]">
                  {/* User Message */}
                  <div className="flex justify-end">
                    <div className="bg-green-600 rounded-lg px-3 py-2 max-w-[200px]">
                      <p className="text-sm text-white">Property dispute ke liye kya karna hoga?</p>
                      <p className="text-xs text-green-100 mt-1">2:30 PM</p>
                    </div>
                  </div>

                  {/* AI Response */}
                  <div className="flex">
                    <div className="bg-muted rounded-lg px-3 py-2 max-w-[200px]">
                      <p className="text-sm text-foreground">
                        Property dispute ke liye pehle aapko title deed check karna hoga. Main aapko step-by-step guide
                        bhej raha hoon:
                      </p>
                      <div className="mt-2 space-y-1">
                        <div className="flex items-center space-x-2 text-xs">
                          <FileText className="h-3 w-3 text-primary" />
                          <span className="text-primary">Property Documents Checklist</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <MapPin className="h-3 w-3 text-red-500" />
                          <span className="text-red-500">Nearest Legal Aid Center</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <Phone className="h-3 w-3 text-green-600" />
                          <span className="text-green-600">Free Consultation Available</span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">2:31 PM</p>
                    </div>
                  </div>

                  {/* Another User Message */}
                  <div className="flex justify-end">
                    <div className="bg-green-600 rounded-lg px-3 py-2 max-w-[200px]">
                      <p className="text-sm text-white">
                        Kya aap chahenge ki main aapko call kar doon? Main Hindi mein explain kar sakta hoon.
                      </p>
                      <p className="text-xs text-green-100 mt-1">2:32 PM</p>
                    </div>
                  </div>
                </div>

                {/* Input Area */}
                <div className="bg-muted px-4 py-3 flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 bg-background border border-border rounded-full px-4 py-2 text-foreground text-sm placeholder-muted-foreground"
                  />
                  <Button size="sm" className="bg-green-600 hover:bg-green-700 rounded-full w-8 h-8 p-0">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Simple Steps to Legal Clarity</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              Get legal assistance in three easy steps. No complex procedures, just straightforward help when you need
              it.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <FileText className="h-8 w-8 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">1. Upload or Ask</h3>
                <p className="text-muted-foreground">
                  Upload a legal document or simply ask your question in your preferred language. Our AI understands
                  context and nuance.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                <Scale className="h-8 w-8 text-accent" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">2. AI Explains Simply</h3>
                <p className="text-muted-foreground">
                  Chanakya AI breaks down complex legal concepts into simple, understandable language. No jargon, just
                  clear explanations.
                </p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold">3. Get Next Steps</h3>
                <p className="text-muted-foreground">
                  Receive actionable next steps including options to contact police, advocates, or continue the
                  conversation via call or WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 lg:py-32 bg-card/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="secondary" className="w-fit mx-auto">
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">Trusted by Thousands</h2>
            <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
              See how Chanakya AI is making legal assistance accessible to people across rural and urban India.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "Chanakya AI helped me understand my rights in my own language. I was able to get proper legal
                  guidance for my property dispute without leaving my village."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src="/indian-rural-woman.jpg" />
                    <AvatarFallback>RM</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Radha Mehta</p>
                    <p className="text-sm text-muted-foreground">Rural User, Gujarat</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "The WhatsApp integration is brilliant! I got immediate help with my employment contract issues. The
                  AI explained everything clearly in Hindi."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src="/indian-urban-man.jpg" />
                    <AvatarFallback>AS</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Arjun Singh</p>
                    <p className="text-sm text-muted-foreground">Urban User, Delhi</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-4">
                  "Finally, legal help that doesn't intimidate! The voice feature helped my mother get advice about her
                  pension rights in Tamil."
                </blockquote>
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src="/indian-woman-professional.png" />
                    <AvatarFallback>PK</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">Priya Kumar</p>
                    <p className="text-sm text-muted-foreground">Urban User, Chennai</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-slate-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance text-white">
              Join Thousands Using Chanakya AI to Simplify Justice
            </h2>
            <p className="text-xl opacity-90 text-pretty text-white">
              Don't let legal complexity hold you back. Get instant, understandable legal guidance in your language,
              whenever you need it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button
  size="lg"
  className="text-lg px-8 py-6 group bg-cyan-600 hover:bg-cyan-700 text-white"
  onClick={() => window.open("https://nyaygpt.vercel.app", "_blank")}
>
  Get Started Free
  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
</Button>

              {/* <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-transparent border-white text-white hover:bg-white hover:text-slate-900"
              >
                <Phone className="mr-2 h-5 w-5" />
                Talk to AI Now
              </Button> */}
            </div>
            <p className="text-sm opacity-75 text-white">
              ✓ Free to start • ✓ No credit card required • ✓ Available 24/7
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Scale className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">Chanakya AI</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Making justice accessible to everyone through AI-powered legal assistance in multiple languages.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-foreground transition-colors">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">© 2024 Chanakya AI. All rights reserved.</p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.39 0-1.601 1.086-1.601 2.207v4.248H8.014v-8.59H3.667v8.59zM5.005 6.575a1.548 1.548 0 11-.003-3.096 1.548 1.548 0 01.003 3.096zm-1.337 9.763H6.34v-8.59H3.667v8.59zM17.668 1H2.328C1.595 1 1 1.581 1 2.298v15.403C1 18.418 1.595 19 2.328 19h15.34c.734 0 1.332-.582 1.332-1.299V2.298C19 1.581 18.402 1 17.668 1z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
