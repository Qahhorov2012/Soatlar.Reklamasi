    // Sahifalar orasida o‘tish funksiyasi
    function showPage(pageId) {
      const pages = ['home', 'products', 'about', 'contact', 'details'];
      pages.forEach(id => {
        document.getElementById(id).style.display = 'none';
      });

      if(pageId === 'details'){
        document.getElementById('main').style.display = 'none';
        document.getElementById('details').style.display = 'block';
      } else {
        document.getElementById('main').style.display = 'block';
        document.getElementById('details').style.display = 'none';
        document.getElementById(pageId).style.display = 'block';
      }
    }

    function openDetails(type) {
      showPage('details');
      let gallery = document.getElementById('details-gallery');
      gallery.innerHTML = '';

      let images = [];
      if(type === 'klassik') {
        document.getElementById('details-title').innerText = "Klassik soat tafsilotlari";
        images = [
          "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500",
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500"
        ];
      } else if(type === 'zamonaviy') {
        document.getElementById('details-title').innerText = "Zamonaviy soat tafsilotlari";
        images = [
          "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500",
          "https://images.unsplash.com/photo-1473181488821-2d23949a045a?w=500",
          "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500"
        ];
      } else if(type === 'sport') {
        document.getElementById('details-title').innerText = "Sport soat tafsilotlari";
        images = [
          "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500",
          "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500",
          "https://images.unsplash.com/photo-1473181488821-2d23949a045a?w=500"
        ];
      }

      images.forEach(src => {
        let img = document.createElement('img');
        img.src = src;
        gallery.appendChild(img);
      });
    }

    function goBack() {
      showPage('products');
    }

    // Sahifa yuklanganda home ko‘rsatiladi
    window.onload = () => {
      showPage('home');
    };