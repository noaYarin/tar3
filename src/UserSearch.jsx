import { useState, useEffect } from "react";
const UserSearch = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (res) {
          return res.json();
        }
      })
      .then((users) => {
        setTimeout(() => {
          setUsers(users);
          setLoading(false);
        }, 3000);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const updateSearch = (e) => {
    setSearch(e.target.value);
  };

  const filterUsersBySearchInput = users.filter((user) => {
    return user.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <>
      <input type="text" onChange={updateSearch} value={search} />
      {loading ? (
        <p>Loading data..</p>
      ) : (
        <div>
          <ul>
            {filterUsersBySearchInput.map((user) => {
              return <li key={user.id}>{user.name}</li>;
            })}
          </ul>
        </div>
      )}
    </>
  );
};

export default UserSearch;
