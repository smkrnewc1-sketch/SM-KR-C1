type ServiceCardProps = {
  title: string;
  desc: string;
  icon?: React.ReactNode;
};

export const ServiceCard = ({ title, desc, icon }: ServiceCardProps) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition duration-300">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="text-blue-600 text-4xl">{icon ?? "💼"}</div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-600">{desc}</p>
      </div>
    </div>
  );
};
