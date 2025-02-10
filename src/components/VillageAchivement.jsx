export default function VillageAchievements() {
    const achievements = [
        {
            image: "/placeholder.svg",
            role: "Army",
            name: "Ashok Kumar S/o Dambar Singh",
            color: "text-red-500",
        },
        {
            image: "/placeholder.svg",
            role: "Retired Defence",
            name: "Buddha Singh S/o Ram Swaroop Singh",
            color: "text-red-500",
        },
        {
            image: "/placeholder.svg",
            role: "Retired Defence",
            name: "Chanderpaal Singh S/o Malkhi Singh",
            color: "text-red-500",
        },
        {
            image: "/placeholder.svg",
            role: "Singer",
            name: "Deepak Raghav S/o Jeetpal Singh",
            color: "text-red-500",
        },
        {
            image: "/placeholder.svg",
            role: "Navy",
            name: "Gaurav Pratap Singh C/O Subhash Singh",
            color: "text-red-500",
        },
    ];

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 overflow-hidden">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-red-500 via-purple-600 to-red-500 text-transparent bg-clip-text">
                    The Prides and The Honors of the Village
                </h1>
                <div className="max-w-3xl mx-auto">
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                        Gram Panchayat is the functional institution of
                        grassroots level governance in almost every village. The
                        Gram Panchayat or elected members have great powers,
                        both executive and judicial.
                    </p>
                </div>
            </div>

            <div className="relative w-full overflow-hidden">
                <div className="flex animate-marquee whitespace-nowrap">
                    {[...achievements, ...achievements].map(
                        (achievement, index) => (
                            <div
                                key={index}
                                className="inline-block w-[250px] mx-4"
                            >
                                <div className="w-[250px]">
                                    <div className="aspect-square relative mb-3 rounded-lg overflow-hidden">
                                        <img
                                            src={
                                                achievement.image ||
                                                "/placeholder.svg"
                                            }
                                            alt={achievement.name}
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                    <div className="text-center">
                                        <h3
                                            className={`font-semibold ${achievement.color}`}
                                        >
                                            {achievement.role}
                                        </h3>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {achievement.name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </div>

            <style jsx global>{`
                @keyframes marquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }
                .animate-marquee {
                    animation: marquee 20s linear infinite;
                    display: inline-block;
                }
            `}</style>
        </div>
    );
}
