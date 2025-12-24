import SectionTitle from "../../../components/common/SectionTitle";
import { BASE_URL } from '../../../data/constants';
import OpenInPage from "./OpenInPage";
// import users from "./../../../data/users";
import UserCard from "./UserCard";
import { useEffect, useState } from 'react';

const LastUsers = () => {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(` ${BASE_URL}/api/users`);
        const data = await res.json();
        // console.log("Fetched users:", data);
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          console.error("Unexpected response format:", data);
        }
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="col-span-2 max-h-max">
      <SectionTitle title="آخرین کاربران" />

      <div className="space-y-3 mt-5">
        {users.slice(-5).map((user) => (
          <UserCard key={user._id} {...user} />
        ))}

        <OpenInPage itemsLength={users.length} navigateTo="/users" />
      </div>
    </div>
  );
};

export default LastUsers;
