import withAuth from "@/HOCs/withAuth";
import useTitle from "@/hooks/useTitle";
const Users = ({ title, hocTitle }) => {
  "use no memo";
  useTitle("کاربران");

  console.log("Title in Users.jsx =", title);
  console.log("hocTitle=", hocTitle);
  return <div>Users</div>;
};

export default withAuth(Users);
