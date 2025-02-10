import {
    Briefcase,
    FileCode,
    BarChart3,
    Search,
    Sun,
    Calendar,
} from "lucide-react";

export default function ServicesSection() {
    const services = [
        {
            icon: Briefcase,
            title: "document",
        },
        {
            icon: FileCode,
            title: "Certificate",
        },
        {
            icon: BarChart3,
            title: "Population description",
        },
        {
            icon: Search,
            title: "Citizen Search",
        },
        {
            icon: Sun,
            title: "Online Complaint",
        },
        {
            icon: Calendar,
            title: "Business Description",
        },
    ];

    return (
        <section className="container-fluid py-16 px-4 md:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-[#4CAF50] mb-6">
                    SERVICES
                </h2>

                <p className="text-center text-gray-600 mb-12 max-w-4xl mx-auto">
                    With the online management system of the Gram Panchayat, you
                    can request any certificate of the Gram Panchayat by logging
                    in to your profile! For any problem in Gram Panchayat You
                    can login with the profile! You can upload the necessary
                    documents to your profile and use them anytime, anywhere!
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <div className="w-24 h-24 rounded-full bg-white shadow-lg flex items-center justify-center mb-4">
                                <service.icon className="w-10 h-10 text-[#4CAF50]" />
                            </div>
                            <h3 className="text-gray-800 text-lg font-medium text-center">
                                {service.title}
                            </h3>
                            <div className="w-12 h-1 bg-[#4CAF50] mt-2" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
