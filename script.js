const container = document.getElementById("user-container");

data.results.forEach(user => {
  const card = document.createElement("div");
  card.className = "user-card";

  const img = document.createElement("img");
  img.src = user.picture.large;
  img.alt = `${user.name.first} ${user.name.last}`;

  const name = document.createElement("h2");
  name.textContent = `${user.name.first} ${user.name.last}`;

  const email = document.createElement("p");
  email.textContent = `Email: ${user.email}`;

  const phone = document.createElement("p");
  phone.textContent = `Phone: ${user.phone}`;

  const country = document.createElement("p");
  country.textContent = `Country: ${user.location.country}`;

  card.appendChild(img);
  card.appendChild(name);
  card.appendChild(email);
  card.appendChild(phone);
  card.appendChild(country);

  container.appendChild(card);
});
