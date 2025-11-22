const UserCards = ({ users }) => {
  return (
    <>
      <section className="flex gap-5 justify-center p-5 m-10  rounded-lg shadow-md shadow-gray-400 bg-blue-500">
        {users.map((user, index) => (
          <div
            className="bg-blue-200 p-5 rounded-lg shadow-lg shadow-gray-400 text-white w-50 h-50"
            key={index}
          >
            <h5>Name:</h5>
            <h5>{user.name}</h5>
            <h5>Email:</h5>
            <h5>{user.email}</h5>
            <h5>Password:</h5>
            <h5>{user.password}</h5>
          </div>
        ))}
      </section>
    </>
  );
};

export default UserCards;
