'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'car-repair@gmail.com',
      href: 'mailto:car-repair@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+88017123-4567',
      href: 'tel:+880171234567',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '123 Dhaka, Bangladesh',
      href: '#',
    },
  ];

  return (
    <div className="w-full min-h-screen  bg-[#AFFF00]/5 ">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-transparent pt-15 pb-8 md:pt-20 md:pb-4 px-4">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto text-center animate-fadeInUp">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance">
            Get in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-[#AFFF00]">Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
            We&apos;d love to hear from you! Whether you have a question about our services, want to discuss a project, or just want to say hello, our team is here to help. Fill out the form below or reach us through any of the contact methods listed.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information Cards */}
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card
                key={index}
                className="p-6 md:p-8 border-0 bg-white/50 dark:bg-secondary/20 backdrop-blur-sm hover:bg-white/70 dark:hover:bg-secondary/30 transition-all duration-300 hover:shadow-lg animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full  bg-[#AFFF00] flex items-center justify-center mb-4 shadow-lg">
                    <Icon className="w-6 h-6 text-black" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{info.label}</h3>
                  <a
                    href={info.href}
                    className="text-foreground/70 hover:text-primary transition-colors duration-300"
                  >
                    {info.value}
                  </a>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Form Section */}
        <Card className="border-0 bg-white/60 dark:bg-secondary/20 backdrop-blur-xl shadow-2xl">
          <div className="p-8 md:p-12">
            {isSuccess && (
              <div className="mb-8 p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 flex items-start gap-3 animate-fadeInUp">
                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-green-900 dark:text-green-200">
                    Message sent successfully!
                  </p>
                  <p className="text-sm text-green-800 dark:text-green-300">
                    We&apos;ll get back to you soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 animate-slideInRight">
                  <Label htmlFor="firstName" className="font-semibold">
                    First Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="please enter your first name"
                    className={`h-12 text-base transition-all duration-300 ${
                      errors.firstName
                        ? 'border-red-500 focus:ring-red-500'
                        : 'focus:ring-primary'
                    }`}
                  />
                  {errors.firstName && (
                    <p className="text-sm text-red-500">{errors.firstName}</p>
                  )}
                </div>

                <div className="space-y-2 animate-slideInLeft">
                  <Label htmlFor="lastName" className="font-semibold">
                    Last Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="please enter your last name"
                    className={`h-12 text-base transition-all duration-300 ${
                      errors.lastName
                        ? 'border-red-500 focus:ring-red-500'
                        : 'focus:ring-primary'
                    }`}
                  />
                  {errors.lastName && (
                    <p className="text-sm text-red-500">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 animate-slideInRight" style={{ animationDelay: '0.1s' }}>
                  <Label htmlFor="email" className="font-semibold">
                    Email <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="please enter your email"
                    className={`h-12 text-base transition-all duration-300 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-500'
                        : 'focus:ring-primary'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2 animate-slideInLeft" style={{ animationDelay: '0.1s' }}>
                  <Label htmlFor="phone" className="font-semibold">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="please enter your phone number"
                    className="h-12 text-base focus:ring-primary transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2 animate-slideInRight" style={{ animationDelay: '0.2s' }}>
                <Label htmlFor="subject" className="font-semibold">
                  Subject <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={`h-12 text-base transition-all duration-300 ${
                    errors.subject
                      ? 'border-red-500 focus:ring-red-500'
                      : 'focus:ring-primary'
                  }`}
                />
                {errors.subject && (
                  <p className="text-sm text-red-500">{errors.subject}</p>
                )}
              </div>

              {/* Message */}
              <div className="space-y-2 animate-slideInLeft" style={{ animationDelay: '0.2s' }}>
                <Label htmlFor="message" className="font-semibold">
                  Message <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  className={`resize-none text-base transition-all duration-300 ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-500'
                      : 'focus:ring-primary'
                  }`}
                />
                {errors.message && (
                  <p className="text-sm text-red-500">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex justify-center pt-4 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-12 px-8 md:px-12 text-base font-semibold bg-gradient-to-r from-primary bg-[#AFFF00] text-black hover:shadow-lg hover:shadow-primary/40 transition-all duration-300 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Message
                    </div>
                  )}
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </div>
  );
}
