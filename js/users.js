// function read() {}
const read = async () => {
  // fetch("http://localhost:8080/users") --> promise
  const response = await fetch("http://localhost:8080/users");
  const data = await response.json();
  return data;
};

const usersAsJsonToHtml = (items) => {
  return items.map((item, index) => {
    return `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${item.gender === "male" ? "M." : "Mme"} ${item.firstName} ${item.lastName}</h5>
                    <p class="card-text">${item.email}</p>
                    <p class="card-text">${item.phone}</p>
                    <p class="card-text">${item.address}</p>
                </div>
            </div>
    `;
  });
};

async function display() {
  const users = await read();
  const usersHtml = usersAsJsonToHtml(users);
  document.getElementById("users").innerHTML = usersHtml.join("");
}

async function search() {
  const query = document.getElementById("query").value;
  const users = await read();
  const fiteredUsers = users.filter((user) => {
    // const firstName = user.firstName
    // const lastName = user.lastName
    const { firstName, lastName } = user;
    return (
      firstName.toLowerCase().includes(query) ||
      lastName.toLowerCase().includes(query)
    );
  });
  const usersHtml = usersAsJsonToHtml(fiteredUsers);
  document.getElementById("users").innerHTML = usersHtml.join("");
}
async function sortUsers() {
  const users = await read();
  const sortedUsers = users.sort((userOne, userTwo) => {
    return userOne.firstName
      .toLowerCase()
      .localeCompare(userTwo.firstName.toLowerCase());
  });
  const usersHtml = usersAsJsonToHtml(sortedUsers);
  document.getElementById("users").innerHTML = usersHtml.join("");
}
