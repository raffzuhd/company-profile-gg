export default function Home() {
  return (
    <>
      {/* Header */}
      <header>
        <div className="logo">
          Gamers <span>Game</span>
        </div>
        <nav>
          <ul>
            <li><a href="#home">Beranda</a></li>
            <li><a href="#about">Tentang</a></li>
            <li><a href="#services">Layanan</a></li>
            <li><a href="#room">Room</a></li>
            <li><a href="#price">Harga</a></li>
            <li><a href="#contact">Kontak</a></li>
          </ul>
        </nav>
      </header>

      {/* Home */}
      <section id="home" className="home">
        <div className="home-text">
          <h1>
            Selamat Datang di <span>Gamers Game</span>
          </h1>
          <p>
            Tempat terbaik untuk menikmati hiburan PlayStation dengan suasana
            nyaman dan seru.
          </p>
          <a href="https://www.instagram.com/direct/t/17844011160232478/?hl=id" target="blank" className="btn">
            Booking Now
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <h2>Tentang Kami</h2>
        <p>
          Gamers Game adalah perusahaan jasa entertainment yang menyediakan
          layanan rental PlayStation dan ninetendo switch dengan suasana modern, nyaman, dan penuh
          hiburan. Kami berkomitmen memberikan pengalaman gaming terbaik bagi
          pelanggan.
        </p>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <h2>Layanan Kami</h2>
        <div className="service-box">
          <div className="card">
            <h3>ps5 & NS</h3>
            <p>Menyediakan PS5 & nintendo switch.</p>
          </div>
          <div className="card">
            <h3>Ruangan Nyaman</h3>
            <p>Ruangan full AC, Sofa empuk, dam suasana yang cozy.</p>
          </div>
          <div className="card">
            <h3>Game terbaru</h3>
            <p>Menyediakan 40+ game terbaru.</p>
          </div>
        </div>
      </section>

      {/* Room */}
      <section id="room" className="room">
        <h2>Room</h2>
        <div className="room-box">
          <img src="/contoh.jpg" alt="Gallery 1" />
          <img src="/contoh.jpg" alt="Gallery 2" />
          <img src="/contoh.jpg" alt="Gallery 3" />
          <img src="/contoh.jpg" alt="Gallery 4" />
        </div>
      </section>

      {/* Price */}
      <section id="price" className="price">
        <h2>Harga</h2>
        <div className="price-box">
          <img src="/price/VIP.jpeg" alt="VIP" />
          <img src="/price/VVIP.jpeg" alt="VVIP" />
          <img src="/price/REG.jpeg" alt="REG" />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <h2>Kontak Kami</h2>
        <p>Email : gamersgame.id@gmail.com </p>
        <p>Telp : +62 822-1482-2102</p>
        <p>instagram : <a href="https://www.instagram.com/gamersgame.id/?hl=id" target="blank" rel="noopener noreferrer">@gamersgame.id</a></p>
        <p>alamat : Rental PS Gamersgame.id, Jl. Kolonel Achmad Syam, Sayang, Jatinangor, Sumedang Regency, West Java 45363</p>
        <div className="map-container">
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.5199604553836!2d107.76959227588912!3d-6.947824593052367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c5c5a2a2e9db%3A0xe0c8f726847a0313!2sRental%20PS%20Gamersgame.id!5e0!3m2!1sid!2sid!4v1755764296033!5m2!1sid!2sid"></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 Gamers Game | PlayStation & nintendo switch Rental</p>
      </footer>
    </>
  );
}
