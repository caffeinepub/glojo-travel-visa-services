import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div>
      <div className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-gold font-semibold tracking-widest text-xs uppercase mb-2">
            Get In Touch
          </p>
          <h1 className="hero-display text-4xl lg:text-5xl font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 max-w-xl">
            Have a question or ready to start planning? Our expert team is
            available 24/7.
          </p>
        </div>
      </div>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-4">
              {[
                {
                  icon: MapPin,
                  label: "Office Address",
                  value: "Suite 1200, One Business Tower, Dubai, UAE",
                },
                { icon: Phone, label: "Phone", value: "+971 4 000 1234" },
                { icon: Mail, label: "Email", value: "info@glojo.travel" },
                {
                  icon: Clock,
                  label: "Hours",
                  value: "Mon–Fri 8am–8pm, Sat 9am–5pm",
                },
              ].map(({ icon: Icon, label, value }) => (
                <Card key={label} className="border-0 shadow-sm">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-gold" />
                    </div>
                    <div>
                      <div className="font-semibold text-navy text-sm">
                        {label}
                      </div>
                      <div className="text-body-gray text-sm">{value}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-sm">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-navy mb-6">
                    Send Us a Message
                  </h2>
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                    data-ocid="contact.form"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-semibold text-navy mb-1.5 block">
                          Name *
                        </Label>
                        <Input
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="Your full name"
                          data-ocid="contact.name_input"
                        />
                      </div>
                      <div>
                        <Label className="text-sm font-semibold text-navy mb-1.5 block">
                          Email *
                        </Label>
                        <Input
                          type="email"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="your@email.com"
                          data-ocid="contact.email_input"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-semibold text-navy mb-1.5 block">
                        Subject
                      </Label>
                      <Input
                        value={form.subject}
                        onChange={(e) => update("subject", e.target.value)}
                        placeholder="How can we help?"
                        data-ocid="contact.subject_input"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-semibold text-navy mb-1.5 block">
                        Message *
                      </Label>
                      <Textarea
                        value={form.message}
                        onChange={(e) => update("message", e.target.value)}
                        placeholder="Tell us about your travel needs..."
                        rows={5}
                        data-ocid="contact.message_textarea"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={sending}
                      className="w-full bg-gold hover:bg-gold-light text-navy font-bold tracking-wider rounded-sm py-5"
                      data-ocid="contact.submit_button"
                    >
                      {sending ? (
                        <>
                          <Loader2 size={16} className="mr-2 animate-spin" />{" "}
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} className="mr-2" /> SEND MESSAGE
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
