import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl font-bold">Contact Us</h1>
      <p className="mb-6 mt-2 text-gray-500">
        Have a question or suggestion? Send us a message.
      </p>
      <ContactForm />
    </div>
  );
}
