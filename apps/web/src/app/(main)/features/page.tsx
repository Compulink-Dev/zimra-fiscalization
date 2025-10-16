"use client";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    title: "Multi-Tenant Architecture",
    description:
      "Manage multiple businesses from a single platform with complete data isolation and security.",
    icon: "🏢",
    capabilities: [
      "Unlimited tenants",
      "Role-based access",
      "Custom branding",
      "Data isolation",
    ],
  },
  {
    title: "POS Integration",
    description:
      "Seamlessly integrate with popular POS systems and custom solutions with our comprehensive API.",
    icon: "💳",
    capabilities: [
      "RESTful API",
      "Webhook support",
      "Real-time sync",
      "Offline mode",
    ],
  },
  {
    title: "ERP Connectivity",
    description:
      "Connect with major ERP systems for automated fiscal data synchronization and reporting.",
    icon: "📊",
    capabilities: [
      "SAP integration",
      "QuickBooks",
      "Oracle Netsuite",
      "Custom connectors",
    ],
  },
  {
    title: "Excel Automation",
    description:
      "Process Excel files automatically with our smart parsing and validation engine.",
    icon: "📝",
    capabilities: [
      "Batch processing",
      "Data validation",
      "Template management",
      "Error reporting",
    ],
  },
  {
    title: "Device Management",
    description:
      "Register and manage fiscal devices across all your locations with ease.",
    icon: "🖨️",
    capabilities: [
      "Auto-discovery",
      "Remote configuration",
      "Health monitoring",
      "Firmware updates",
    ],
  },
  {
    title: "Compliance Dashboard",
    description:
      "Real-time compliance monitoring with alerts and comprehensive audit trails.",
    icon: "📈",
    capabilities: [
      "Live monitoring",
      "Audit reports",
      "Compliance alerts",
      "Custom thresholds",
    ],
  },
  {
    title: "Offline Capability",
    description:
      "Continue operations even without internet connection with smart synchronization.",
    icon: "🌐",
    capabilities: [
      "Local storage",
      "Auto-sync",
      "Conflict resolution",
      "Queue management",
    ],
  },
  {
    title: "Security & Encryption",
    description:
      "Enterprise-grade security with end-to-end encryption and compliance certifications.",
    icon: "🔒",
    capabilities: [
      "AES-256 encryption",
      "GDPR compliant",
      "SOC 2 certified",
      "Regular audits",
    ],
  },
];

const integrationPartners = [
  { name: "SAP", logo: "🔵" },
  { name: "Oracle", logo: "🔴" },
  { name: "QuickBooks", logo: "🔵" },
  { name: "Square", logo: "🟢" },
  { name: "Shopify", logo: "🟢" },
  { name: "Zoho", logo: "🔵" },
  { name: "Microsoft Dynamics", logo: "🟠" },
  { name: "FreshBooks", logo: "🟢" },
];

export default function Features() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <section className="px-4 py-20 lg:py-28">
        <div className="container mx-auto text-center">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl lg:text-6xl font-bold mb-6"
            >
              Powerful{" "}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Features
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed"
            >
              Everything you need for seamless ZIMRA fiscalization across all
              your business systems
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <a href="#features">Explore Features</a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="/dashboard">Get Started</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Integration Partners */}
      <section className="py-16 bg-white dark:bg-slate-950 border-y">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-8">
              Trusted by businesses using
            </h3>
            <div className="flex flex-wrap justify-center gap-8 items-center">
              {integrationPartners.map((partner, index) => (
                <motion.div
                  key={partner.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="text-4xl">{partner.logo}</div>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    {partner.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-4">
              Comprehensive Feature Set
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
            >
              Designed to handle all your fiscalization needs with
              enterprise-grade reliability
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-2 hover:border-blue-500 transition-all duration-300 hover:shadow-xl group">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="text-3xl">{feature.icon}</div>
                      <Badge
                        variant="secondary"
                        className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300"
                      >
                        New
                      </Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                    <div className="space-y-2">
                      {feature.capabilities.map((capability) => (
                        <div
                          key={capability}
                          className="flex items-center gap-2 text-sm"
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-slate-700 dark:text-slate-300">
                            {capability}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="container mx-auto text-center">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="max-w-4xl mx-auto"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-6">
              Ready to Transform Your Fiscal Operations?
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl mb-8 opacity-90">
              Join thousands of businesses using our platform for seamless ZIMRA
              compliance
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center"
            >
              <Button asChild size="lg" variant="secondary" className="px-8">
                <a href="/dashboard">Start Free Trial</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="px-8 border-white text-white hover:bg-white hover:text-blue-600"
              >
                <a href="/contact">Schedule Demo</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
