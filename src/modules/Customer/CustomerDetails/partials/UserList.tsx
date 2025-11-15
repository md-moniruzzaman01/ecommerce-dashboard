import ProfileCard from "./ProfileCard";

type User = {
  id: number;
  name: string;
  avatar: string;
  role: string;
};

type UserListProps = {
  users: User[];
};

const UserList = ({ users }: UserListProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {users.map((user) => (
        <ProfileCard
          key={user.id}
          name={user.name}
          avatar={user.avatar}
          role={user.role}
        />
      ))}
    </div>
  );
};

export default UserList;
