import React, { useEffect, useState } from "react";
import axios from "./api/axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    axios
      .get("/users?limit=20")
      .then((response) => {
        const usersWithRealImages = response.data.users.map((user, index) => ({
          ...user,
          realImage: `https://i.pravatar.cc/150?img=${index + 1}`
        }));

        setUsers(usersWithRealImages);
        setIsLoading(false)
      })
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
    {isLoading ? 
    <p className="title">is Loading .......</p>
    :
    <div className="container">
  <h2 className="title">Users</h2>

  <div className="grid">
    {users.map((user) => (
      <div key={user.id} className="card">
        <div className="avatar-wrapper">
          <img
            src={user.realImage}
            alt={user.firstName}
            className="avatar"
          />
        </div>

        <h3>
          {user.firstName} {user.lastName}
        </h3>
        
        <p className="info">Age: {user.age} </p>
        <p className="info"> {user.company.title}</p>
      </div>
    ))}
  </div>
</div>
}
</>
  );
}

export default UserList;
