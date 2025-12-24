import { Navigate } from "react-router";

const withAuth = (WrapperComponent) => {
  // return function (props) {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     return <WrapperComponent {...props} hocTitle="تایتل پرنت" />;
  //   }
  //   return <Navigate to="/" />;
  // };

  const EnhancedComponent = (props) => {
    const token = localStorage.getItem("token");

    if (token) {
      return <WrapperComponent {...props} hocTitle="تایتل پرنت" />;
    }

    return <Navigate to="/" />;
  };

  EnhancedComponent.displayName = `WithAuth(${WrapperComponent.name})`;

  return EnhancedComponent;
};
export default withAuth;
