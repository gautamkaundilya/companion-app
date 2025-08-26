const profiles = [
  { 
    id: 1, 
    name: "Aditi Sharma", 
    gender: "Female", 
    city: "Delhi", 
    price: 2500, 
    interests: "Movies, Travel", 
    img: "https://pbs.twimg.com/profile_images/1768374590949277696/liofNr1O.jpg" 
  },
  { 
    id: 2, 
    name: "Shreya reddy", 
    gender: "Female", 
    city: "Delhi", 
    price: 3500, 
    interests: "Movies, Travel", 
    img: "https://storage.googleapis.com/ares-profile-pictures/hd/xxpriyax-897dd72bd978d824391d9a078d15da53_hd.jpg" 
  },
  { 
    id: 3, 
    name: "Rohit Verma", 
    gender: "Male", 
    city: "Mumbai", 
    price: 1200, 
    interests: "Gaming, Music", 
    img: "https://i.pravatar.cc/150?img=12" 
  },
  { 
    id: 4, 
    name: "Neha Kapoor", 
    gender: "Female", 
    city: "Bangalore", 
    price: 2000, 
    interests: "Foodie, Trekking", 
    img: "https://www.influencer.in/wp-content/uploads/2023/03/megahna1.jpg" 
  },
    // 🔥 15 more profiles
  { id: 5, name: "Simran Kaur", gender: "Female", city: "Chandigarh", price: 1800, interests: "Shopping, Makeup", img: "https://storage.googleapis.com/ares-profile-pictures/hd/mahisarna-5ef1ac495612e78c1a5be80b36fd623a_hd.jpg" },
  { id: 6, name: "Karan Malhotra", gender: "Male", city: "Jaipur", price: 1300, interests: "Cricket, Fitness", img: "https://i.pravatar.cc/150?img=14" },
  { id: 7, name: "Priya Nair", gender: "Female", city: "Kochi", price: 1700, interests: "Books, Art", img: "https://storage.googleapis.com/ares-profile-pictures/hd/arushivirani-a72245befa5ec5c092a3b2f1dbc58505_hd.jpg" },
  { id: 8, name: "Vikram Singh", gender: "Male", city: "Lucknow", price: 1100, interests: "Politics, Travel", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO3fU27Ne6OyQI17EPx2kGU3x8xdPAnhG_-Q&s" },
  { id: 9, name: "Ananya Gupta", gender: "Female", city: "Hyderabad", price: 2200, interests: "Dance, Food", img: "https://images.lifestyleasia.com/wp-content/uploads/sites/7/2020/07/27143824/109764783_342638893428467_6172889083097258380_n-819x1024.jpg" },
  { id: 10, name: "Siddharth Jain", gender: "Male", city: "Ahmedabad", price: 1400, interests: "Stock Market, Music", img: "https://digitalscholar.in/wp-content/uploads/2022/11/sandeep-rai-male-fashion-influencer.jpg" },
  { id: 11, name: "Megha Reddy", gender: "Female", city: "Chennai", price: 1900, interests: "Singing, Fashion", img: "https://i.pinimg.com/736x/24/5f/40/245f40bffb9fc13780a85ae3235a81ef.jpg" },
  { id: 12, name: "Rahul Khanna", gender: "Male", city: "Delhi", price: 1250, interests: "Fitness, Cars", img: "https://mum-objectstore.e2enetworks.net/tringcoin/seo_popular_master/202411151658_Vc39WOCkZoHf2pR7.webp" },
  { id: 13, name: "Pooja Mishra", gender: "Female", city: "Patna", price: 1500, interests: "Cooking, Movies", img: "https://www.top10about.com/wp-content/uploads/2020/04/Sofia-Ansari-669x700.jpg" },
  { id: 14, name: "Harsh Tiwari", gender: "Male", city: "Indore", price: 1350, interests: "Coding, Gaming", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6z2S1RBhw3awd1z2xaDE_Xqj_mJy4TwZdDw&s" },
  { id: 15, name: "Ritika Saxena", gender: "Female", city: "Kanpur", price: 2100, interests: "Painting, Yoga", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL8o1dlQzdwQPZTFrwyGw6CdT4YfGUZLgAWYq-WZ7emBjGgvW81_DZuniV7DYZXwbaW1g&usqp=CAU" },
  { id: 16, name: "Nikhil Choudhary", gender: "Male", city: "Gurgaon", price: 1600, interests: "Travelling, Business", img: "https://mum-objectstore.e2enetworks.net/tringcoin/seo_popular_master/202411151557_btB5gRjDstLY2L3W.webp" },
  { id: 17, name: "Shruti Desai", gender: "Female", city: "Surat", price: 1750, interests: "Reading, Shopping", img: "https://www.top10about.com/wp-content/uploads/2020/04/Ketika-Sharma-700x648.jpg" },
  { id: 18, name: "Aditya Roy", gender: "Male", city: "Noida", price: 1550, interests: "Football, Startups", img: "https://storage.googleapis.com/ares-profile-pictures/hd/tushar_dkb-6dae9ab1b83ada0448f57db42c68ceba_hd.jpg" },
  { id: 19, name: "Sonia Dutta", gender: "Female", city: "Kolkata", price: 2300, interests: "Singing, Traveling", img: "https://www.desiblitz.com/wp-content/uploads/2019/09/Top-25-Bollywood-Actresses-in-Bikini-Photos-that-Sizzle-Poonam-Panday.jpg" },
  { 
    id: 5, 
    name: "Arjun Mehta", 
    gender: "Male", 
    city: "Pune", 
    price: 1000, 
    interests: "Dance, Parties", 
    img: "https://images.augustman.com/wp-content/uploads/sites/6/2023/08/25162539/Untitled-59.png" 
  },
];

function renderProfiles(list) {
  const container = document.getElementById("profiles");
  container.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "profile-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="profile-pic">
      <h3>${p.name}</h3>
      <p>${p.city} • ₹${p.price}</p>
    `;
    card.onclick = () => openDrawer(p);
    container.appendChild(card);
  });
}

function openDrawer(profile) {
  document.getElementById("drawerImg").src = profile.img;
  document.getElementById("drawerName").innerText = profile.name;
  document.getElementById("drawerGender").innerText = "Gender: " + profile.gender;
  document.getElementById("drawerCity").innerText = "City: " + profile.city;
  document.getElementById("drawerPrice").innerText = "Price: ₹" + profile.price;
  document.getElementById("drawerInterests").innerText = "Interests: " + profile.interests;
  
  const bookBtn = document.getElementById("bookBtn");
  bookBtn.onclick = () => book(profile.name);

  document.getElementById("profileDrawer").classList.add("open");
}

function closeDrawer() {
  document.getElementById("profileDrawer").classList.remove("open");
}

function book(name) {
  alert(`Booking request sent for ${name}!`);
}

document.getElementById("searchInput").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = profiles.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.interests.toLowerCase().includes(q) ||
    p.city.toLowerCase().includes(q)
  );
  renderProfiles(filtered);
});

// Initial render
renderProfiles(profiles);

function openDrawer(profile) {
  document.getElementById("drawerImg").src = profile.img;
  document.getElementById("drawerName").innerText = profile.name;
  document.getElementById("drawerGender").innerText = "Gender: " + profile.gender;
  document.getElementById("drawerCity").innerText = "City: " + profile.city;
  document.getElementById("drawerPrice").innerText = "Price: ₹" + profile.price;
  document.getElementById("drawerInterests").innerText = "Interests: " + profile.interests;
  
  const bookBtn = document.getElementById("bookBtn");
  bookBtn.onclick = () => book(profile.name);

  document.getElementById("profileDrawer").classList.add("open");

  // 🔥 ab profiles container ko shift karna hai
  document.getElementById("profilesWrapper").classList.add("shifted");
}

function closeDrawer() {
  document.getElementById("profileDrawer").classList.remove("open");
  document.getElementById("profilesWrapper").classList.remove("shifted");
}
