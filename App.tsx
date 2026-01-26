import { StatusBar } from "expo-status-bar";
import React from "react";
import {
  ImageBackground,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const services = [
  {
    title: "Engine Wash",
    detail:
      "Deep cleaning of your engine, removing dirt, grease, and debris that affects performance.",
    price: "$45-100",
  },
  {
    title: "Polish 1 Step",
    detail:
      "Remove scratches and swirl marks for a smooth, glossy, mirror-like shine.",
    price: "$120-250",
  },
  {
    title: "Wax Protection",
    detail:
      "Premium finish that enhances shine with a durable, long-lasting protective layer.",
    price: "$45-100",
  },
  {
    title: "Window Tint",
    detail:
      "Enhanced privacy, UV protection, and reduced heat with high-quality tint films.",
    price: "Quote",
  },
  {
    title: "Paint Decontamination",
    detail:
      "Clay bar treatment removes embedded contaminants for silky-smooth paint.",
    price: "$50-100",
  },
  {
    title: "Full Detail Package",
    detail: "Complete interior and exterior transformation for your vehicle.",
    price: "Quote",
  },
];

const packages = [
  {
    name: "Easy Scheduling",
    price: "Mon-Sat: 8AM - 6PM",
    description: "Pick your preferred date and time.",
    features: ["We work around your schedule", "Fast responses on calls/WhatsApp"],
  },
  {
    name: "Mobile Service",
    price: "We come to you",
    description: "On-site detailing wherever you need us.",
    features: ["Home, office, or curbside", "Fully equipped team"],
  },
  {
    name: "Premium Quality",
    price: "Top products",
    description: "Professional-grade products and techniques.",
    features: ["Attention to detail", "Satisfaction-focused service"],
  },
];

const addOns = [
  "Professional-grade products",
  "Attention to every detail",
  "100% satisfaction guarantee",
  "Flexible scheduling",
  "Competitive pricing",
  "Same-day service available",
];

const testimonials = [
  {
    name: "Jacob Williams",
    quote:
      "My car looked brand new after the service at Smart Pit Stop. An amazing job! I won't go anywhere else.",
  },
  {
    name: "Emily Thompson",
    quote:
      "The attention to detail is impressive. They not only left my car spotless but explained every step of the process. Highly recommended.",
  },
  {
    name: "Michael Carter",
    quote:
      "The Smart Pit Stop team completely transformed my truck. It felt like it had just rolled out of the dealership.",
  },
];

const faqs = [
  {
    question: "Do you bring your own water and power?",
    answer:
      "Yes. We arrive fully equipped with a water tank and generator, so we can detail anywhere.",
  },
  {
    question: "How do I book?",
    answer:
      "Tap Book Now or call/text us. We confirm availability and arrival time.",
  },
  {
    question: "How long does a full detail take?",
    answer:
      "Most full details take 2-4 hours depending on vehicle size and condition.",
  },
];

const stats = [
  { value: "Mobile", label: "We come to you" },
  { value: "Mon-Sat", label: "8AM - 6PM" },
  { value: "Top", label: "Premium products" },
];

const phone = "tel:+15045594031";
const whatsapp = "https://wa.me/15045594031";
const bookingUrl = whatsapp;
const heroImage =
  "https://smartpitstopdetalling.lovable.app/assets/hero-car-CqhfmjEo.jpg";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Smart Pit Stop</Text>
            <Text style={styles.brandSub}>Premium Mobile Detailing</Text>
          </View>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => Linking.openURL(phone)}
          >
            <Text style={styles.headerButtonText}>Call</Text>
          </TouchableOpacity>
        </View>

        <ImageBackground
          source={{ uri: heroImage }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTag}>Premium mobile detailing</Text>
            <Text style={styles.heroTitle}>Premium car detailing</Text>
            <Text style={styles.heroSubtitle}>
              Professional mobile car detailing services that come to you.
              Transform your vehicle with our expert team and premium products.
            </Text>
            <View style={styles.heroCtas}>
              <TouchableOpacity
                style={[styles.button, styles.primaryButton]}
                onPress={() => Linking.openURL(bookingUrl)}
              >
                <Text style={styles.primaryButtonText}>Book via WhatsApp</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.secondaryButton]}
                onPress={() => Linking.openURL(phone)}
              >
                <Text style={styles.secondaryButtonText}>Call Us Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        <View style={styles.statsRow}>
          {stats.map((stat) => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Smart Pit Stop</Text>
          <Text style={styles.sectionBody}>
            Mobile service that meets you where you are. We use professional
            products, expert techniques, and flexible scheduling to deliver a
            showroom-ready finish.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Signature Services</Text>
          {services.map((service) => (
            <View key={service.title} style={styles.serviceCard}>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDetail}>{service.detail}</Text>
              {service.price && (
                <Text style={styles.servicePrice}>{service.price}</Text>
              )}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Book With Us</Text>
          {packages.map((pkg) => (
            <View key={pkg.name} style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{pkg.name}</Text>
                {pkg.price ? (
                  <Text style={styles.cardPrice}>{pkg.price}</Text>
                ) : null}
              </View>
              <Text style={styles.cardDescription}>{pkg.description}</Text>
              {pkg.features.map((feature) => (
                <Text key={feature} style={styles.cardFeature}>
                  - {feature}
                </Text>
              ))}
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What You Get</Text>
          <View style={styles.tagRow}>
            {addOns.map((addon) => (
              <Text key={addon} style={styles.tag}>
                {addon}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>1</Text>
            <Text style={styles.stepText}>Request a quote and pick a time.</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>2</Text>
            <Text style={styles.stepText}>We arrive with water & power.</Text>
          </View>
          <View style={styles.step}>
            <Text style={styles.stepNumber}>3</Text>
            <Text style={styles.stepText}>Drive away in a spotless ride.</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Testimonials</Text>
          {testimonials.map((item) => (
            <View key={item.name} style={styles.quoteCard}>
              <Text style={styles.quoteText}>"{item.quote}"</Text>
              <Text style={styles.quoteName}>- {item.name}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>FAQs</Text>
          {faqs.map((faq) => (
            <View key={faq.question} style={styles.faqItem}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <Text style={styles.faqAnswer}>{faq.answer}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact</Text>
          <Text style={styles.sectionBody}>
            Mobile service - we come to you. Open Monday - Saturday from 8AM to
            6PM.
          </Text>
          <View style={styles.contactRow}>
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={() => Linking.openURL(phone)}
            >
              <Text style={styles.primaryButtonText}>
                Call +1 (504) 559-4031
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.contactRow}>
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={() => Linking.openURL(whatsapp)}
            >
              <Text style={styles.secondaryButtonText}>WhatsApp Us</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0A0A0A",
  },
  container: {
    padding: 20,
    paddingBottom: 60,
    backgroundColor: "#0A0A0A",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  brand: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  brandSub: {
    color: "#B5B5B5",
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    marginTop: 4,
  },
  headerButton: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#FF4D4D",
    paddingVertical: 6,
    paddingHorizontal: 16,
  },
  headerButtonText: {
    color: "#FF4D4D",
    fontWeight: "600",
  },
  hero: {
    height: 360,
    borderRadius: 24,
    overflow: "hidden",
    marginBottom: 24,
  },
  heroImage: {
    borderRadius: 24,
  },
  heroOverlay: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.55)",
  },
  heroTag: {
    color: "#FF4D4D",
    fontWeight: "600",
    letterSpacing: 2,
    textTransform: "uppercase",
    fontSize: 12,
    marginBottom: 8,
  },
  heroTitle: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 8,
  },
  heroSubtitle: {
    color: "#E6E6E6",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  heroCtas: {
    flexDirection: "row",
    gap: 12,
    flexWrap: "wrap",
  },
  button: {
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {
    backgroundColor: "#FF4D4D",
  },
  primaryButtonText: {
    color: "#121212",
    fontWeight: "600",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: "#FF4D4D",
  },
  secondaryButtonText: {
    color: "#FF4D4D",
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    justifyContent: "space-between",
  },
  statCard: {
    flex: 1,
    backgroundColor: "#141414",
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#1E1E1E",
  },
  statValue: {
    color: "#FF4D4D",
    fontSize: 18,
    fontWeight: "700",
  },
  statLabel: {
    color: "#CFCFCF",
    fontSize: 12,
    textAlign: "center",
    marginTop: 6,
  },
  section: {
    marginTop: 28,
    gap: 12,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
  },
  sectionBody: {
    color: "#CFCFCF",
    lineHeight: 22,
  },
  serviceCard: {
    backgroundColor: "#141414",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#222222",
    gap: 6,
  },
  serviceTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  serviceDetail: {
    color: "#CFCFCF",
    lineHeight: 20,
  },
  servicePrice: {
    color: "#FF4D4D",
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#141414",
    borderRadius: 16,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#222222",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  cardPrice: {
    color: "#FF4D4D",
    fontWeight: "600",
  },
  cardDescription: {
    color: "#CFCFCF",
  },
  cardFeature: {
    color: "#E5E5E5",
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  tag: {
    backgroundColor: "#1F1F1F",
    color: "#FF4D4D",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    alignSelf: "flex-start",
    overflow: "hidden",
  },
  step: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FF4D4D",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "700",
    color: "#121212",
  },
  stepText: {
    color: "#E5E5E5",
  },
  quoteCard: {
    backgroundColor: "#141414",
    padding: 16,
    borderRadius: 16,
    gap: 8,
  },
  quoteText: {
    color: "#F5F5F5",
    fontStyle: "italic",
  },
  quoteName: {
    color: "#FF4D4D",
    fontWeight: "600",
  },
  faqItem: {
    backgroundColor: "#141414",
    padding: 16,
    borderRadius: 16,
    gap: 6,
  },
  faqQuestion: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  faqAnswer: {
    color: "#CFCFCF",
  },
  contactRow: {
    marginTop: 10,
  },
});
