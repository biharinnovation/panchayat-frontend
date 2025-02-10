import {
    Users,
    UserCircle,
    Heart,
    Users2,
    Baby,
    Skull,
    SquareStackIcon as CardStack,
    Building2,
    Briefcase,
    ShoppingCart,
    Building,
    Phone,
    UserSquare2,
    FileSpreadsheet,
    MessageSquareWarning,
} from "lucide-react";

export default function ImportantLinks() {
    const links = [
        {
            icon: <Users className="w-6 h-6" />,
            title: "Ward Member",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <UserCircle className="w-6 h-6" />,
            title: "MNREGA Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Building2 className="w-6 h-6" />,
            title: "Latrine",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Users2 className="w-6 h-6" />,
            title: "Family Register",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Heart className="w-6 h-6" />,
            title: "Ayushman Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Baby className="w-6 h-6" />,
            title: "Birth List",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Skull className="w-6 h-6" />,
            title: "Death List",
            href: "#",
            color: "text-red-600",
        },
        {
            icon: <CardStack className="w-6 h-6" />,
            title: '"NO" Adhaar',
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <UserCircle className="w-6 h-6" />,
            title: "E-Shram Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Briefcase className="w-6 h-6" />,
            title: "Labor Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <ShoppingCart className="w-6 h-6" />,
            title: "Ration Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Building className="w-6 h-6" />,
            title: "NRV",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <FileSpreadsheet className="w-6 h-6" />,
            title: "electoral rolls",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Phone className="w-6 h-6" />,
            title: "Main Mobile",
            href: "#",
            color: "text-red-600",
        },
        {
            icon: <Users2 className="w-6 h-6" />,
            title: "Elderly",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <UserSquare2 className="w-6 h-6" />,
            title: "Pensioners",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <UserCircle className="w-6 h-6" />,
            title: "Family ID",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <CardStack className="w-6 h-6" />,
            title: "Awva Card",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <Skull className="w-6 h-6" />,
            title: "District Death Certificate",
            href: "#",
            color: "text-green-600",
        },
        {
            icon: <MessageSquareWarning className="w-6 h-6" />,
            title: "Gram Panchayat Grievance",
            href: "#",
            color: "text-red-600",
        },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8">
            <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-2">
                    Important Links/ Important Link
                </h2>
                <p className="text-muted-foreground">
                    All the important links on which all the lists of Gram
                    Panchayat can be seen by clicking!
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {links.map((link, index) => (
                    <a
                        key={index}
                        href={link.href}
                        className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors no-underline"
                    >
                        <div className={`${link.color}`}>{link.icon}</div>
                        <span className="font-medium ">{link.title}</span>
                    </a>
                ))}
            </div>
        </div>
    );
}
