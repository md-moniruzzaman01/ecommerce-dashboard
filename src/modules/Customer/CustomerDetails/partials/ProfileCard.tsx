type ProfileCardProps = {
  name: string;
  avatar: string;
  role: string;
};

const ProfileCard = ({ name, avatar, role }: ProfileCardProps) => {
  return (
    <div className="p-4 rounded-lg shadow-md flex items-center space-x-4">
      <img className="w-12 h-12 rounded-full" src={avatar} alt={name} />
      <div>
        <h2 className="text-lg font-semibold text-gray-900">{name}</h2>
        <p className="text-sm text-gray-600">{role}</p>
      </div>
    </div>
  );
};

export default ProfileCard;
