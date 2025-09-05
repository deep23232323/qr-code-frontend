import { FaEdit, FaImage, FaDatabase, FaChartBar } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaDatabase className="text-3xl text-blue-500" />,
      title: "1. Set User Data",
      description: "Add your required data in key-value format. This step is mandatory.",
    },
    {
      icon: <FaImage className="text-3xl text-green-500" />,
      title: "2. Add Optional Images",
      description: "Upload pictures that appear when your QR is scanned.",
    },
    {
      icon: <FaEdit className="text-3xl text-purple-500" />,
      title: "3. Update Anytime",
      description: "Edit your QR data without changing the actual QR code image.",
    },
    {
      icon: <FaChartBar className="text-3xl text-yellow-500" />,
      title: "4. Scan Analytics",
      description: "Track how many people have scanned your QR code.",
    },
  ];

  return (
    <section className="py-16 px-6 bg-gray-50 text-center mt-40">
      <h2 className="text-3xl font-bold mb-12 text-gray-800">How to Create Dynamic QR Code</h2>
      <div className="grid gap-10 md:grid-cols-2 max-w-5xl mx-auto">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 transition transform hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mb-4">{step.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
            <p className="text-gray-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
