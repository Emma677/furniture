interface TeamCardProps {
    name: string;
    role: string;
    image: string;
}

const TeamCard = ({ name, role, image }: TeamCardProps) => {
    return (
        <div className="flex flex-col gap-4">
            <div className="overflow-hidden">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-[420px] object-cover grayscale hover:grayscale-0 transition duration-500"
                />
            </div>
            <div>
                <h3 className="font-semibold text-lg">{name}</h3>
                <p className="text-sm text-gray-500">{role}</p>
            </div>
        </div>
    );
};

export default TeamCard;
