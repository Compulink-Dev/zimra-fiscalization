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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Users,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";

const contactMethods = [
  {
    icon: Phone,
    title: "Phone Support",
    description: "Speak directly with our support team",
    contact: "+263 24 123 4567",
    hours: "Mon-Fri 8:00 AM - 5:00 PM",
    color: "bg-blue-500",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us an email anytime",
    contact: "support@zimrafiscal.com",
    hours: "Typically reply within 2 hours",
    color: "bg-green-500",
  },
  {
    icon: MapPin,
    title: "Visit Office",
    description: "Meet us in person",
    contact: "123 Business District, Harare",
    hours: "Mon-Fri 9:00 AM - 5:00 PM",
    color: "bg-purple-500",
  },
  {
    icon: Clock,
    title: "Emergency Support",
    description: "24/7 for critical issues",
    contact: "+263 78 123 4567",
    hours: "Available 24/7",
    color: "bg-red-500",
  },
];

const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Customer Success Manager",
    email: "sarah@zimrafiscal.com",
    specialty: "Implementation & Training",
    image: "👩‍💼",
  },
  {
    name: "David Chen",
    role: "Technical Support Lead",
    email: "david@zimrafiscal.com",
    specialty: "Technical Issues & API",
    image: "👨‍💻",
  },
  {
    name: "Grace Banda",
    role: "Compliance Specialist",
    email: "grace@zimrafiscal.com",
    specialty: "ZIMRA Regulations",
    image: "👩‍⚖️",
  },
];

const faqItems = [
  {
    question: "How quickly will I get a response?",
    answer:
      "We guarantee responses within 2 hours for standard inquiries and 1 hour for emergency issues during business hours.",
  },
  {
    question: "Do you offer on-site support?",
    answer:
      "Yes, we provide on-site implementation and training services for enterprise clients in the Harare area.",
  },
  {
    question: "Can I integrate with my existing POS system?",
    answer:
      "Absolutely! We support integration with all major POS systems and can develop custom connectors if needed.",
  },
  {
    question: "What's your implementation timeline?",
    answer:
      "Most businesses are fully operational within 2-4 weeks, depending on complexity and integration requirements.",
  },
];

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    priority: "medium",
    subject: "",
    message: "",
  });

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

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSubmitted(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          priority: "medium",
          subject: "",
          message: "",
        });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.log("COntact errror occured : ", error);

      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Hero Section */}
      <section className="px-4 py-20 lg:py-28 bg-gradient-to-br from-blue-600/10 to-green-600/10">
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
              {"Let's "}
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Connect
              </span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed"
            >
              Ready to streamline your ZIMRA fiscalization? Our team is here to
              help you achieve seamless compliance and operational excellence.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Button
                asChild
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
              >
                <a href="#contact-form">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Send Message
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="mailto:support@zimrafiscal.com">
                  <Mail className="w-4 h-4 mr-2" />
                  Email Us
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="tel:+263241234567">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-4">
              Multiple Ways to Reach Us
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
            >
              Choose the most convenient way to connect with our expert team
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full text-center border-2 hover:border-blue-500 transition-all duration-300 hover:shadow-xl group">
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 ${method.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <method.icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                      {method.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {method.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-slate-900 dark:text-slate-100 mb-2 text-lg">
                      {method.contact}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {method.hours}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 px-4 bg-white dark:bg-slate-950">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold mb-4">Send Us a Message</h2>
                <p className="text-slate-600 dark:text-slate-300 text-lg">
                  {`Fill out the form below and we'll get back to you within 2
                  business hours. For urgent matters, call our emergency support
                  line.`}
                </p>
              </div>

              <Card id="contact-form" className="border-2 shadow-lg">
                <CardContent className="p-6">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 mb-6">
                        {` Thank you for contacting ZIMRA Fiscal. We'll get back to
                        you shortly.`}
                      </p>
                      <Button
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        className="mr-4"
                      >
                        Send Another Message
                      </Button>
                      <Button asChild>
                        <Link href="/">Return Home</Link>
                      </Button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) =>
                              handleInputChange("name", e.target.value)
                            }
                            placeholder="John Doe"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              handleInputChange("email", e.target.value)
                            }
                            placeholder="john@company.com"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="company">Company Name</Label>
                          <Input
                            id="company"
                            value={formData.company}
                            onChange={(e) =>
                              handleInputChange("company", e.target.value)
                            }
                            placeholder="Your Company"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="priority">Priority Level</Label>
                          <Select
                            value={formData.priority}
                            onValueChange={(value) =>
                              handleInputChange("priority", value)
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">
                                Low - General Inquiry
                              </SelectItem>
                              <SelectItem value="medium">
                                Medium - Technical Question
                              </SelectItem>
                              <SelectItem value="high">
                                High - Urgent Issue
                              </SelectItem>
                              <SelectItem value="urgent">
                                Urgent - System Down
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="subject">Subject *</Label>
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) =>
                            handleInputChange("subject", e.target.value)
                          }
                          placeholder="How can we help you?"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="message">Message *</Label>
                        <Textarea
                          id="message"
                          value={formData.message}
                          onChange={(e) =>
                            handleInputChange("message", e.target.value)
                          }
                          placeholder="Please describe your requirements, questions, or issues in detail..."
                          rows={6}
                          required
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Sending Your Message...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Team & Information Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Team Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Meet Your Support Team
                  </CardTitle>
                  <CardDescription>
                    Our dedicated experts are ready to assist you with any
                    questions
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={member.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 p-4 rounded-lg border-2 border-transparent hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300"
                    >
                      <div className="text-3xl flex-shrink-0">
                        {member.image}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-lg truncate">
                          {member.name}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                          {member.role}
                        </p>
                        <p className="text-sm text-blue-600 dark:text-blue-400 truncate">
                          {member.email}
                        </p>
                        <Badge
                          variant="secondary"
                          className="mt-2 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        >
                          {member.specialty}
                        </Badge>
                      </div>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Response Time Guarantee */}
              <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Response Time Guarantee
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                      <span className="font-medium">Emergency Issues</span>
                      <Badge className="bg-white text-blue-600 font-bold">
                        1 HOUR
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                      <span className="font-medium">High Priority</span>
                      <Badge className="bg-white text-blue-600 font-bold">
                        2 HOURS
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-white/10 rounded-lg">
                      <span className="font-medium">Standard Inquiries</span>
                      <Badge className="bg-white text-blue-600 font-bold">
                        4 HOURS
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* FAQ Quick Links */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Help & Resources</CardTitle>
                  <CardDescription>
                    Common questions and helpful resources
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    "Device Registration Process",
                    "POS Integration Guide",
                    "Offline Mode Setup",
                    "Compliance Requirements",
                    "API Documentation",
                    "Pricing Plans",
                  ].map((item, index) => (
                    <motion.a
                      key={item}
                      href={`/help#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform"></div>
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                        {item}
                      </span>
                    </motion.a>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl font-bold mb-4">
              Frequently Asked Questions
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto"
            >
              Quick answers to common questions about our services and support
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {faqItems.map((faq, index) => (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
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
              Start Your Fiscalization Journey Today
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-xl mb-8 opacity-90">
              Join hundreds of businesses that trust us for their ZIMRA
              compliance needs
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Button asChild size="lg" variant="secondary" className="px-8">
                <a href="#contact-form">Schedule Free Demo</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="px-8 border-white text-white hover:bg-white hover:text-blue-600"
              >
                <a href="/pricing">View Pricing Plans</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
