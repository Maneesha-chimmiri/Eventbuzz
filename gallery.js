
    var categories = {
      wedding_Decor: [
        { name: "Entrance Gate", price: 50000, image: "https://th.bing.com/th/id/OIP.9XkQVadWgd41IZZIGvy3YAHaHl?r=0&rs=1&pid=ImgDetMain" },
        {name: "Vidhi Mandapa", price: 70000, image: "manda2.jpg" },
        {name: "Reception Mandapam", price: 60000, image: "https://th.bing.com/th/id/OIP.iJ2LQyvype1J1LljdLmYlQHaE7?w=238&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
        {name: "Photo Booth", price: 20000, image: "https://i.pinimg.com/736x/9a/22/86/9a2286ca6eb96d71c9fed12f8d3ada2e.jpg" },
        {name: "Reception Bar", price: 40000, image: "https://i.pinimg.com/736x/e5/fa/af/e5faaf5010d846c5bdb7174e6567918f.jpg" },
        {name: "DJ/Band", price: 10000, image: "https://i.pinimg.com/736x/5b/58/73/5b58737aad8bb6e2480f4159868dcb1b.jpg" },
        {name: "LED Wall", price: 5000, image: "https://i.pinimg.com/736x/90/a3/f2/90a3f22793890f4e17b233bb259866d4.jpg" },
        { name: "Special Entry", price: 42000, image: "https://i.pinimg.com/736x/4b/0b/62/4b0b6245dafb07a1a97aed5cce990587.jpg" }
      ],
      Wedding_Management: [
        { name: "Venue Booking", price: 95000, image: "https://i.pinimg.com/736x/28/03/72/2803723b378eb10250f1594bd94fa20d.jpg" },
        { name: "Virtual Broadcasting", price: 45000, image: "https://i.pinimg.com/736x/59/0f/d1/590fd1706d606020d010ccb0812f69d3.jpg" },
        { name: "Designer Wedding Cards", price: 3000, image: "https://i.pinimg.com/736x/c7/4a/4a/c74a4ad0a1947a0934fac3bf0d5dde71.jpg" },
        { name: "Catering", price: 90000, image: "https://i.pinimg.com/736x/04/ed/be/04edbec496130dc29e9e4ed0b806afba.jpg" },
        { name: "Bartenders", price: 50000, image: "https://i.pinimg.com/736x/36/9a/1b/369a1b2d11785319d6cd71f8b1815eb0.jpg" },
        { name: "celebrityManagement", price: 100000, image: "https://radiancevision.in/blog/wp-content/uploads/2022/03/celebrity-management.jpg" }
      ],
      Conference_Metting: [
        { name: "Event Conceptualization and Theme Development", phttpsrice: 15000, image: "https://i.pinimg.com/736x/4a/4d/2c/4a4d2c0a0784fadc63c557202e1436c6.jpg" },
        { name: "Registration and Welcome", price: 15000, image: "https://i.pinimg.com/736x/af/5d/f8/af5df8855a08d1907550344faa29c029.jpg" },
        { name: "Stage Setup and Technical Aspects", price: 15000, image: "https://i.pinimg.com/736x/9c/7b/69/9c7b690408dd7619ea28691dadd74f8a.jpg" },
        { name: "Enpower and Entertainment", price: 15000, image: "https://i.pinimg.com/736x/ca/a3/c8/caa3c80ba1b00736b8d72d13205e9cb0.jpg" },
        { name: "Hybrid and Virtual Event Capabilities", price: 15000, image: "https://i.pinimg.com/736x/b2/75/33/b27533b4177c41545dfb178aa16f2ff7.jpg"},
        { name: "Speaker Arrangements and Sponsor Branding", price: 15000, image: "https://i.pinimg.com/736x/14/aa/e0/14aae0b77dde9f1855d62c87964844b8.jpg" }
      ],
      Product_Launch: [
        { name: "Corporate Meeting", price: 25000, image: "https://i.pinimg.com/736x/08/bf/6c/08bf6cd8deed80328817562c62bdaf21.jpg" }
      ],
      Birthday: [
        { name: "B", price: 25000, image: "https://via.placeholder.com/300x200?text=Corporate+Meet" }
      ]
    };

    function showCategory(type) {
      document.querySelectorAll('.gallery').forEach(g => g.classList.remove('active'));
      var container = document.getElementById(type);
      container.classList.add('active');
      container.innerHTML = '';

      categories[type].forEach(design => {
        var item = document.createElement("div");
        item.className = "gallery-item";

        var img = document.createElement("img");
        img.src = design.image;

        var info = document.createElement("div");
        info.className = "info";

        var title = document.createElement("h3");
        title.textContent = design.name;

        var price = document.createElement("p");
        price.textContent = "₹" + design.price;

        var btn = document.createElement("button");
        btn.textContent = "Register";
        btn.onclick = function () {
          openRegistrationForm(design.name);
        };

        info.appendChild(title);
        info.appendChild(price);
        info.appendChild(btn);
        item.appendChild(img);
        item.appendChild(info);
        container.appendChild(item);
      });
    }

    function openRegistrationForm(designName) {
      document.getElementById("designName").textContent = designName;
      document.getElementById("registerForm").style.display = "block";
      window.scrollTo({ top: document.getElementById("registerForm").offsetTop - 20, behavior: 'smooth' });
    }

    function submitForm() {
      var name = document.getElementById("name").value;
      var email = document.getElementById("email").value;
      var date = document.getElementById("date").value;
      var message = document.getElementById("message").value;
      var design = document.getElementById("designName").textContent;

      if (name && email && message && date) {
        alert(`Thank you, ${name}! You've registered for "${design}".`);
        document.getElementById("registerForm").style.display = "none";
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("message").value = "";
      } else {
        alert("Please fill in all fields.");
      }
    }

    function submitContact() {
      var name = document.getElementById("contactName").value;
      var email = document.getElementById("contactEmail").value;
      var message = document.getElementById("contactMessage").value;

      if (name && email && message) {
        alert(`Thank you, ${name}. We've received your message and will get in touch soon!`);
        document.getElementById("contactName").value = "";
        document.getElementById("contactEmail").value = "";
        document.getElementById("contactMessage").value = "";
      } else {
        alert("Please complete all contact fields.");
      }
    }
  