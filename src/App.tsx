import iroNews from './assets/iro_news.jpg'
import productsImage from './assets/products.png'
import keypadImage from './assets/keypad.png'

const projects = [
  {
    title: 'AI 요약 서비스',
    desc: '사용자에게 핵심 내용을 빠르게 전달하는 웹 서비스를 구현했습니다.',
    image: iroNews,
  },
  {
    title: '쇼핑몰 관리자 페이지',
    desc: '제품 관리와 주문 상태를 한눈에 확인할 수 있는 대시보드를 제작했습니다.',
    image: productsImage,
  },
  {
    title: '브랜드 랜딩 페이지',
    desc: '모바일과 데스크톱 모두 자연스럽게 보이는 반응형 페이지를 개발했습니다.',
    image: keypadImage,
  },
]

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="logo">PORTFOLIO</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">Frontend Developer</p>
            <h1>사용자 경험을 고민하는 개발자</h1>
            <p>
              React와 TypeScript로 빠르고 깔끔한 웹 경험을 만드는 포트폴리오입니다.
            </p>
            <a className="cta" href="#projects">프로젝트 보기</a>
          </div>
        </section>

        <section id="about" className="section">
          <h2>About Me</h2>
          <p>
            안녕하세요. 저는 지난 10년간 국비지원 IT 교육기관에서 웹 개발자를 양성해 온 웹 개발 전문 강사입니다.
            HTML/CSS, JavaScript, React 등 프런트엔드 언어와 라이브러리, Java, Python,
            Spring Boot, Express, Django 등의 백엔드 언어와 프레임워크를 실무 중심으로 교육하며
            수많은 예비 개발자들의 취업과 성장을 함께해 왔습니다.
          </p>
          <p>
            강의에서는 단순히 문법을 전달하는 것이 아니라, 실제 기업에서 요구하는 프로젝트 수행 능력과
            문제 해결 능력을 기를 수 있도록 실습 중심의 교육을 진행하고 있습니다.
            또한 학습자의 수준을 고려한 맞춤형 지도와 지속적인 피드백을 통해 비전공자도 자신감을 갖고
            개발자로 성장할 수 있도록 돕고 있습니다.
          </p>
          <p>
            웹 사이트 운영을 위해 GitHub, Vercel, Render, AWS 등 클라우드 플랫폼을 경험하고,
            SQL 기반의 DBMS를 활용할 수 있도록 지도해 왔습니다.
            빠르게 변화하는 IT 기술에 발맞추기 위해 AI, 머신러닝, 클라우드 등 최신 기술을 지속적으로
            연구하며 교육 과정에 반영하고 있습니다.
          </p>
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="card-grid">
            {projects.map((project) => (
              <article className="card" key={project.title}>
                <img className="card-image" src={project.image} alt={project.title} />
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Contact</h2>
          <p>이메일: sudo2100@naver.com</p>
          <p>GitHub: github.com/kiyongee2</p>
        </section>
      </main>
    </div>
  )
}

export default App
