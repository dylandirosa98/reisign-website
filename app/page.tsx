'use client'

import {
  FileText,
  PenTool,
  Zap,
  Shield,
  Clock,
  Users,
  CheckCircle,
  ArrowRight,
  Building2,
  FileSignature,
  Sparkles,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'

const APP_URL = 'https://app.reisign.com'

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white border-b border-[var(--gray-200)] z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="text-xl font-bold text-[var(--primary-900)]">
            REI Sign
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-[var(--gray-600)] hover:text-[var(--gray-900)]">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-[var(--gray-600)] hover:text-[var(--gray-900)]">How It Works</a>
            <a href="#pricing" className="text-sm font-medium text-[var(--gray-600)] hover:text-[var(--gray-900)]">Pricing</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={`${APP_URL}/login`}
              className="px-4 py-2 text-sm font-medium text-[var(--gray-700)] hover:text-[var(--gray-900)]"
            >
              Log In
            </a>
            <a
              href={`${APP_URL}/signup`}
              className="px-4 py-2 text-sm font-semibold text-white bg-[var(--primary-900)] rounded hover:bg-[var(--primary-800)]"
            >
              Start Free Trial
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-[var(--gray-200)] px-6 py-4">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-sm font-medium text-[var(--gray-600)]">Features</a>
              <a href="#how-it-works" className="text-sm font-medium text-[var(--gray-600)]">How It Works</a>
              <a href="#pricing" className="text-sm font-medium text-[var(--gray-600)]">Pricing</a>
              <hr className="border-[var(--gray-200)]" />
              <a href={`${APP_URL}/login`} className="text-sm font-medium text-[var(--gray-700)]">Log In</a>
              <a
                href={`${APP_URL}/signup`}
                className="px-4 py-2 text-sm font-semibold text-white bg-[var(--primary-900)] rounded text-center"
              >
                Start Free Trial
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium text-[var(--primary-900)] bg-[var(--primary-50)] rounded-full border border-[var(--primary-100)]">
              <Sparkles className="w-4 h-4" />
              Built for Real Estate Wholesalers
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--gray-900)] mb-6 leading-tight">
              Close Deals Faster with Professional Contract Management
            </h1>
            <p className="text-lg text-[var(--gray-600)] mb-8 max-w-2xl mx-auto">
              REI Sign streamlines your wholesaling workflow with legally-compliant templates,
              instant e-signatures, and AI-powered contract generation. Get from lead to signed contract in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`${APP_URL}/signup`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[var(--primary-900)] rounded hover:bg-[var(--primary-800)]"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-[var(--gray-700)] bg-white border border-[var(--gray-300)] rounded hover:bg-[var(--gray-50)]"
              >
                See How It Works
              </a>
            </div>
            <p className="mt-4 text-sm text-[var(--gray-500)]">
              No credit card required. 14-day free trial.
            </p>
          </div>

          {/* Hero Image/Preview */}
          <div className="mt-16 relative">
            <div className="bg-[var(--gray-100)] rounded border border-[var(--gray-200)] p-4 md:p-8">
              <div className="bg-white rounded border border-[var(--gray-200)] overflow-hidden">
                {/* Mock Dashboard */}
                <div className="bg-white border-b border-[var(--gray-200)] px-4 py-3 flex items-center gap-4">
                  <div className="text-sm font-bold text-[var(--primary-900)]">REI Sign</div>
                  <div className="flex gap-6 text-sm text-[var(--gray-600)]">
                    <span className="text-[var(--primary-900)] font-medium border-b-2 border-[var(--primary-900)] pb-2">Dashboard</span>
                    <span>Contracts</span>
                    <span>Templates</span>
                    <span>Properties</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-[var(--gray-900)]">Recent Contracts</h3>
                    <button className="px-3 py-1.5 text-sm font-medium text-white bg-[var(--primary-900)] rounded">+ New Contract</button>
                  </div>
                  <div className="space-y-3">
                    {[
                      { address: '123 Oak Street, Phoenix, AZ', status: 'Completed', statusColor: 'var(--success-700)', bgColor: 'var(--success-100)' },
                      { address: '456 Pine Avenue, Scottsdale, AZ', status: 'Pending', statusColor: 'var(--primary-700)', bgColor: 'var(--primary-100)' },
                      { address: '789 Maple Drive, Tempe, AZ', status: 'Draft', statusColor: 'var(--gray-600)', bgColor: 'var(--gray-100)' },
                    ].map((contract, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-[var(--gray-50)] rounded border border-[var(--gray-200)]">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-[var(--gray-400)]" />
                          <span className="text-sm font-medium text-[var(--gray-900)]">{contract.address}</span>
                        </div>
                        <span
                          className="px-2 py-1 text-xs font-medium rounded"
                          style={{ color: contract.statusColor, backgroundColor: contract.bgColor }}
                        >
                          {contract.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-[var(--gray-50)] border-y border-[var(--gray-200)]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10x', label: 'Faster Contract Creation' },
              { value: '100%', label: 'Legally Compliant' },
              { value: '50+', label: 'State Templates' },
              { value: '24/7', label: 'E-Signature Access' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[var(--primary-900)]">{stat.value}</div>
                <div className="text-sm text-[var(--gray-600)] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-4">
              Everything You Need to Close More Deals
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              REI Sign provides all the tools wholesalers need to create, send, and track contracts efficiently.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: FileSignature,
                title: 'Professional Templates',
                description: 'State-specific purchase agreements and assignment contracts that are legally vetted and ready to use.'
              },
              {
                icon: PenTool,
                title: 'E-Signatures',
                description: 'Get contracts signed instantly with secure, legally-binding electronic signatures. No more printing and scanning.'
              },
              {
                icon: Sparkles,
                title: 'AI-Powered Generation',
                description: 'Create custom templates from plain text. Our AI formats your contracts professionally in seconds.'
              },
              {
                icon: Building2,
                title: 'Property Management',
                description: 'Track all your properties in one place. Auto-link contracts to properties for easy organization.'
              },
              {
                icon: Clock,
                title: 'Status Tracking',
                description: 'Know exactly where each contract stands. Track drafts, sent contracts, and completed deals.'
              },
              {
                icon: Users,
                title: 'Team Collaboration',
                description: 'Invite team members to your account. Everyone can create and manage contracts together.'
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-white border border-[var(--gray-200)] rounded">
                <div className="w-10 h-10 flex items-center justify-center bg-[var(--primary-50)] rounded mb-4">
                  <feature.icon className="w-5 h-5 text-[var(--primary-900)]" />
                </div>
                <h3 className="text-lg font-semibold text-[var(--gray-900)] mb-2">{feature.title}</h3>
                <p className="text-sm text-[var(--gray-600)]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6 bg-[var(--gray-50)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-4">
              From Lead to Signed Contract in 3 Steps
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              REI Sign simplifies your entire contract workflow so you can focus on finding deals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Select a Template',
                description: 'Choose from our library of state-specific templates or create your own custom template with AI assistance.'
              },
              {
                step: '2',
                title: 'Fill in the Details',
                description: 'Enter property information, seller details, and pricing. Our smart forms auto-populate common fields.'
              },
              {
                step: '3',
                title: 'Send for Signature',
                description: 'Send the contract directly to the seller. They sign electronically and you get notified instantly.'
              },
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-center">
                  <div className="w-12 h-12 flex items-center justify-center bg-[var(--primary-900)] text-white text-xl font-bold rounded-full mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--gray-900)] mb-2">{step.title}</h3>
                  <p className="text-sm text-[var(--gray-600)]">{step.description}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-6 left-[60%] w-[80%] border-t-2 border-dashed border-[var(--gray-300)]" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href={`${APP_URL}/signup`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[var(--primary-900)] rounded hover:bg-[var(--primary-800)]"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-[var(--gray-600)] max-w-2xl mx-auto">
              Start free and upgrade as your business grows. No hidden fees, no surprises.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter Plan */}
            <div className="p-8 bg-white border border-[var(--gray-200)] rounded">
              <h3 className="text-lg font-semibold text-[var(--gray-900)] mb-2">Starter</h3>
              <p className="text-sm text-[var(--gray-600)] mb-4">Perfect for getting started</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[var(--gray-900)]">$0</span>
                <span className="text-[var(--gray-600)]">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['5 contracts/month', 'Basic templates', 'E-signatures', 'Email support'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--gray-600)]">
                    <CheckCircle className="w-4 h-4 text-[var(--success-700)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={`${APP_URL}/signup`}
                className="block w-full py-2 text-center text-sm font-semibold text-[var(--gray-700)] bg-white border border-[var(--gray-300)] rounded hover:bg-[var(--gray-50)]"
              >
                Start Free
              </a>
            </div>

            {/* Pro Plan */}
            <div className="p-8 bg-[var(--primary-900)] text-white rounded relative">
              <div className="absolute top-0 right-0 px-3 py-1 text-xs font-medium bg-[var(--primary-700)] rounded-bl rounded-tr">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold mb-2">Professional</h3>
              <p className="text-sm text-blue-200 mb-4">For active wholesalers</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-blue-200">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Unlimited contracts', 'All state templates', 'Custom templates', 'AI template generation', 'Priority support', 'Team access (3 users)'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-blue-100">
                    <CheckCircle className="w-4 h-4" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={`${APP_URL}/signup?plan=pro`}
                className="block w-full py-2 text-center text-sm font-semibold text-[var(--primary-900)] bg-white rounded hover:bg-blue-50"
              >
                Start Free Trial
              </a>
            </div>

            {/* Enterprise Plan */}
            <div className="p-8 bg-white border border-[var(--gray-200)] rounded">
              <h3 className="text-lg font-semibold text-[var(--gray-900)] mb-2">Enterprise</h3>
              <p className="text-sm text-[var(--gray-600)] mb-4">For teams and brokerages</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-[var(--gray-900)]">$149</span>
                <span className="text-[var(--gray-600)]">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['Everything in Pro', 'Unlimited team members', 'Custom branding', 'API access', 'Dedicated support', 'Custom integrations'].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[var(--gray-600)]">
                    <CheckCircle className="w-4 h-4 text-[var(--success-700)]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href={`${APP_URL}/signup?plan=enterprise`}
                className="block w-full py-2 text-center text-sm font-semibold text-[var(--gray-700)] bg-white border border-[var(--gray-300)] rounded hover:bg-[var(--gray-50)]"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[var(--gray-50)]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[var(--gray-900)] mb-4">
              Trusted by Wholesalers Nationwide
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "REI Sign cut my contract creation time in half. I can now focus on finding more deals instead of paperwork.",
                name: "Marcus Johnson",
                title: "Wholesaler, Phoenix AZ"
              },
              {
                quote: "The e-signature feature is a game changer. Sellers can sign on their phone and I get notified instantly.",
                name: "Sarah Chen",
                title: "Real Estate Investor, Dallas TX"
              },
              {
                quote: "Finally, a tool built specifically for wholesalers. The state-specific templates give me confidence in my contracts.",
                name: "David Williams",
                title: "Wholesaler, Atlanta GA"
              },
            ].map((testimonial, i) => (
              <div key={i} className="p-6 bg-white border border-[var(--gray-200)] rounded">
                <p className="text-sm text-[var(--gray-600)] mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                <div>
                  <div className="text-sm font-semibold text-[var(--gray-900)]">{testimonial.name}</div>
                  <div className="text-xs text-[var(--gray-500)]">{testimonial.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-[var(--primary-900)]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Close More Deals?
          </h2>
          <p className="text-lg text-blue-200 mb-8">
            Join thousands of wholesalers who use REI Sign to streamline their contract workflow.
            Start your free trial today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`${APP_URL}/signup`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-[var(--primary-900)] bg-white rounded hover:bg-blue-50"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`${APP_URL}/login`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white border border-white rounded hover:bg-white/10"
            >
              Log In
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[var(--gray-900)]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-lg font-bold text-white mb-4">REI Sign</div>
              <p className="text-sm text-gray-400">
                Professional contract management for real estate wholesalers.
              </p>
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-4">Product</div>
              <ul className="space-y-2">
                <li><a href="#features" className="text-sm text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#pricing" className="text-sm text-gray-400 hover:text-white">Pricing</a></li>
                <li><a href="#how-it-works" className="text-sm text-gray-400 hover:text-white">How It Works</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-4">Company</div>
              <ul className="space-y-2">
                <li><a href="/about" className="text-sm text-gray-400 hover:text-white">About</a></li>
                <li><a href="/contact" className="text-sm text-gray-400 hover:text-white">Contact</a></li>
                <li><a href="/blog" className="text-sm text-gray-400 hover:text-white">Blog</a></li>
              </ul>
            </div>
            <div>
              <div className="text-sm font-semibold text-white mb-4">Legal</div>
              <ul className="space-y-2">
                <li><a href="/privacy" className="text-sm text-gray-400 hover:text-white">Privacy Policy</a></li>
                <li><a href="/terms" className="text-sm text-gray-400 hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center">
            <p className="text-sm text-gray-400">
              &copy; {new Date().getFullYear()} REI Sign. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
