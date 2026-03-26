import React from "react";

const StatsCard = ({ title, value, subValue, trend, variant = "neutral" }: any) => {
    const variants: any = {
        neutral: "bg-[#15151a]",
        success: "bg-[#064e3b]/20 border-[#059669]/30",
        warning: "bg-[#78350f]/20 border-[#d97706]/30",
        error: "bg-[#7f1d1d]/20 border-[#dc2626]/30",
    };

    const textColors: any = {
        neutral: "text-blue-500",
        success: "text-emerald-500",
        warning: "text-amber-500",
        error: "text-rose-500",
    };

    return (
        <div className={`${variants[variant]} border border-[#26262e] rounded-2xl p-6 transition-transform hover:scale-[1.02] cursor-default`}>
            <p className="text-gray-400 text-sm font-medium mb-2">{title}</p>
            <div className="flex items-end justify-between">
                <div>
                    <h3 className={`text-3xl font-bold ${textColors[variant]}`}>{value}</h3>
                    <p className="text-xs text-gray-500 mt-1">{subValue}</p>
                </div>
                {trend && (
                    <span className={`text-xs px-2 py-1 rounded-full bg-[#26262e] ${trend > 0 ? "text-emerald-500" : "text-rose-500"}`}>
                        {trend > 0 ? "+" : ""}{trend}%
                    </span>
                )}
            </div>
        </div>
    );
};

export default StatsCard;
