import { createContext, useState } from "react";

export const Authcontext = createContext(null);

const Authprovider = ({ children }) => {
  const [users, setUsers] = useState(null);
  const role = users?.role || null;
  const authenticated = Boolean(users);

  return (
    <Authcontext.Provider
      value={{ users, setUsers, role, authenticated }}
    >
      {children}
    </Authcontext.Provider>
  );
};

export default Authprovider;
