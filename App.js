const ModalContext = React.createContext();

const App = () => {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalText, setModalText] = React.useState('');

  const openModal = (text) => {
    setModalText(text);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  React.useEffect(() => {
    const sections = document.querySelectorAll('.animate');
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting){
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach(sec => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <ModalContext.Provider value={{ openModal }}>
      <Header />
      <Nav />
      <About />
      <Services />
      <Testimonials />
      <FAQ />
      <Contact />
      {modalOpen && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <p>{modalText}</p>
            <button style={styles.button} onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
};

// Header
const Header = () => {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header style={styles.header}>
      <div style={styles.hero} className="animate">
        <div style={styles.heroText}>
          <h1 style={styles.heroName}>Cristina Sala</h1>
          <h2 style={styles.heroSubtitle}>Career Coach</h2>
          <p style={styles.heroTagline}>It's a long way to the top. Own your path.</p>
          <button 
            onClick={scrollToContact} 
            style={{...styles.button, animation:'pulse 2s infinite'}}
            className="pulse"
          >
            Book a Free Consultation
          </button>
        </div>
        <img 
          src="https://res.cloudinary.com/daax7ebjd/image/upload/v1755201904/IO_AIC_zl35gr.jpg" 
          alt="Cristina" 
          style={styles.heroImg}
        />
      </div>
    </header>
  );
};

// Nav
const Nav = () => {
  const [active, setActive] = React.useState('');
  React.useEffect(() => {
    const sections = document.querySelectorAll('section');
    const onScroll = () => {
      let current = '';
      sections.forEach(sec => {
        const top = sec.offsetTop - 120;
        if (window.pageYOffset >= top) current = sec.id;
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav style={styles.nav}>
      {['about','services','testimonials','faq','contact'].map(id => (
        <a 
          key={id} 
          href={`#${id}`} 
          style={{...styles.navLink, color: active===id ? '#00f0ff' : '#ff00f0'}}
        >
          {id.charAt(0).toUpperCase() + id.slice(1)}
        </a>
      ))}
    </nav>
  );
};

// About
const About = () => (
  <section id="about" style={{...styles.section, background:'#111'}} className="animate">
    <h2>About Me</h2>
    <div style={{display:'flex',alignItems:'center',gap:'20px',flexWrap:'wrap', justifyContent:'center'}}>
      <img 
        src="https://res.cloudinary.com/daax7ebjd/image/upload/v1755201904/IO_AIC_zl35gr.jpg" 
        alt="Profile" 
        style={{width:'150px',height:'150px',objectFit:'cover',borderRadius:'15px'}} 
      />
      <p style={{flex:1,color:'#fff',maxWidth:'500px',textAlign:'center'}}>
        I’m a tech-savvy HR & Ops pro with 10+ years in Tech & Gaming. I help professionals <strong>level up their careers</strong>, optimize resumes, conquer interviews, and make bold moves.
      </p>
    </div>
  </section>
);

// Services
const Services = () => {
  const { openModal } = React.useContext(ModalContext);
  const servicesData = [
    { title: "Career Transition Coaching", desc: "Personalized guidance for your next career move.", icon:"🕹️" },
    { title: "Resume & LinkedIn Optimization", desc: "Make your profile level up!", icon:"💻" },
    { title: "Interview Preparation", desc: "Ace interviews confidently.", icon:"🎯" },
  ];
  return (
    <section id="services" style={styles.section} className="animate">
      <h2>Services</h2>
      <div style={styles.services}>
        {servicesData.map((s,i)=>(
          <div key={i} style={styles.service} className="service-card" onClick={()=>openModal(`${s.title}: ${s.desc}`)}>
            <div style={{fontSize:'2.5em',marginBottom:'10px'}}>{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// Testimonials
const Testimonials = () => {
  const [index, setIndex] = React.useState(0);
  const testimonials = [
    {text:'"Cristina helped me land my dream job in just 3 months!" – Maria', avatar:'https://i.pravatar.cc/60?img=5'},
    {text:'"I finally understood how to present myself on LinkedIn, thanks to Cristina." – Luca', avatar:'https://i.pravatar.cc/60?img=15'},
    {text:'"Her coaching gave me the confidence to switch industries successfully." – Fabio', avatar:'https://i.pravatar.cc/60?img=20'}
  ];
  React.useEffect(()=>{
    const interval = setInterval(()=>setIndex(prev=>(prev+1)%testimonials.length),5000);
    return ()=>clearInterval(interval);
  },[]);
  return (
    <section id="testimonials" style={{...styles.section, background:'#0d0d0d'}} className="animate">
      <h2 style={{color:'#00f0ff'}}>Testimonials</h2>
      <div style={{display:'flex',alignItems:'center',gap:'15px',justifyContent:'center',marginBottom:'10px',transition:'all 0.5s'}}>
        <img src={testimonials[index].avatar} alt="avatar" style={{borderRadius:'50%',border:'2px solid #ff00f0'}}/>
        <p style={{fontStyle:'italic',maxWidth:'500px',color:'#fff'}}>{testimonials[index].text}</p>
      </div>
    </section>
  );
};

// FAQ
const FAQ = () => {
  const faqData = [
    { q:"How long is a coaching session?", a:"Sessions are 60 mins, fully adaptable to your needs." },
    { q:"Do you offer packages?", a:"Yes! Book single sessions or packs of 5 with discounts." }
  ];
  const [openIndex, setOpenIndex] = React.useState(null);
  return (
    <section id="faq" style={{...styles.section, background:'#111'}} className="animate">
      <h2 style={{color:'#00f0ff'}}>FAQ</h2>
      {faqData.map((f,i)=>(
        <div key={i} style={styles.faqItem}>
          <div style={styles.faqQuestion} onClick={()=>setOpenIndex(openIndex===i?null:i)}>
            {f.q} {openIndex===i ? '➖' : '➕'}
          </div>
          {openIndex===i && <div style={styles.faqAnswer}>{f.a}</div>}
        </div>
      ))}
    </section>
  );
};

// Contact
const Contact = () => {
  const [submitted,setSubmitted] = React.useState(false);
  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  };
  return (
    <section id="contact" style={{...styles.section, background:'#0d0d0d'}} className="animate">
      <h2 style={{color:'#00f0ff'}}>Contact Me</h2>
      <form onSubmit={handleSubmit} style={{maxWidth:'500px',margin:'auto'}}>
        <input type="text" placeholder="Your Name" required style={styles.input}/>
        <input type="email" placeholder="Your Email" required style={styles.input}/>
        <textarea placeholder="Your Message" rows="5" required style={styles.input}></textarea>
        <button type="submit" style={{...styles.button, background:'#ff00f0', color:'#fff', boxShadow:'0 0 10px #ff00f0'}} className="pulse">Send Message</button>
      </form>
      {submitted && <p style={{color:'#00f0ff',textAlign:'center',marginTop:'10px'}}>Thanks! Your message has been sent.</p>}
    </section>
  );
};

// Styles
const styles = {
  header:{background:'linear-gradient(135deg,#0f0c29,#302b63,#24243e)',padding:'60px 20px',color:'#00f0ff'},
  hero:{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    maxWidth: '900px',
    margin: 'auto',
    gap: '20px'
  },
  heroText:{
    flex: '1',
    minWidth: '250px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center'
  },
  heroName:{fontFamily:'Orbitron, sans-serif',fontSize:'3em',color:'#00f0ff',margin:0,textShadow:'3px 3px 15px #ff00f0'},
  heroSubtitle:{fontFamily:'Orbitron, sans-serif',fontSize:'1.8em',color:'#00f0ff',margin:'10px 0',textShadow:'none'},
  heroTagline:{fontFamily:'Orbitron, sans-serif',fontSize:'1.4em',color:'#00f0ff',margin:'10px 0'},
  heroImg:{width:'150px',height:'150px',objectFit:'cover',border:'3px solid #00f0ff',borderRadius:'15px'},
  button:{padding:'12px 25px',background:'#00f0ff',color:'#111',border:'none',borderRadius:'25px',cursor:'pointer',marginTop:'10px',transition:'0.3s',fontWeight:'bold',fontFamily:'Orbitron, sans-serif',boxShadow:'0 0 8px #00f0ff'},
  nav:{position:'fixed',top:0,right:0,background:'#111',padding:'10px 20px',boxShadow:'0 2px 5px rgba(0,0,0,0.5)',borderRadius:'0 0 10px 0',zIndex:1000},
  navLink:{margin:'0 10px',textDecoration:'none',fontWeight:'bold',transition:'color 0.3s',fontFamily:'Orbitron, sans-serif'},
  section:{padding:'80px 20px',maxWidth:'900px',margin:'auto',transition:'all 0.8s ease',borderRadius:'10px',fontFamily:'Roboto, sans-serif',opacity:0,transform:'translateY(50px)'},
  services:{display:'flex',flexWrap:'wrap',gap:'20px',justifyContent:'center'},
  service:{background:'#111',padding:'30px',borderRadius:'15px',cursor:'pointer',transition:'all 0.3s',width:'250px',textAlign:'center',boxShadow:'0 0 10px #00f0ff',color:'#fff'},
  testimonial:{textAlign:'center',padding:'20px',borderRadius:'15px'},
  faqItem:{borderBottom:'1px solid #444',marginBottom:'10px'},
  faqQuestion:{cursor:'pointer',padding:'10px',fontWeight:'bold',display:'flex',justifyContent:'space-between',alignItems:'center',background:'#222',borderRadius:'8px',paddingLeft:'15px',paddingRight:'15px',color:'#fff'},
  faqAnswer:{padding:'10px 15px',color:'#ccc',background:'#111',borderRadius:'8px',marginTop:'5px'},
  input:{width:'100%',padding:'12px',marginBottom:'10px',borderRadius:'8px',border:'1px solid #444',outline:'none',transition:'0.3s',background:'#222',color:'#fff'},
  modal:{display:'flex',position:'fixed',top:0,left:0,width:'100%',height:'100%',background:'rgba(0,0,0,0.8)',justifyContent:'center',alignItems:'center'},
  modalContent:{background:'#111',padding:'30px',borderRadius:'15px',textAlign:'center',maxWidth:'400px',color:'#00f0ff'}
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
