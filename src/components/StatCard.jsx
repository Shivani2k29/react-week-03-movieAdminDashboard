import { Users, Ticket, IndianRupee, Film } from "lucide-react";

const iconMap = {
  Users: <Users size={24} className="text-white" />,
  Ticket: <Ticket size={24} className="text-white" />,
  IndianRupee: <IndianRupee size={24} className="text-white" />,
  Film: <Film size={24} className="text-white" />,
};

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center gap-4">
      <div className={`${color} p-4 rounded-xl`}>
        {iconMap[icon]}
      </div>
      <div>
        <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;