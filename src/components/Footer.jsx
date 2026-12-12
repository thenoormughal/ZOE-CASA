import { ArrowUpRight, ArrowUp } from 'lucide-react'
import '../styles/footer.css'

const navigation = [
  { label: 'Imagine.', href: '#imagine' },
  { label: 'Explore.', href: '#explore' },
  { label: 'Feel.', href: '#feel' },
  { label: 'Create.', href: '#create' },
]

export default function Footer() {
  return (
    <footer className="zoe-footer">
      <div className="zf-top">
        <span>ZOE CASA / DESIGN STUDIO</span>
        <span>KARACHI, PAKISTAN</span>
      </div>

      <div className="zf-blueprint" aria-hidden="true">
        <svg
          viewBox="0 0 650 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="zf-grid">
            <path d="M0 40H650M0 80H650M0 120H650M0 160H650M0 200H650" />
            <path d="M130 0V240M260 0V240M390 0V240M520 0V240" />
          </g>

          <g className="zf-structure">
            <path d="M90 183L310 232L560 144L340 100Z" />
            <path d="M90 183V58L340 8V100" />
            <path d="M340 8L560 55V144" />
            <path d="M90 58L310 110L560 55M310 110V232" />
            <path d="M120 189V87L281 124V225" />
            <path d="M140 193V109L260 137V220" />
            <path d="M365 206V108L505 77V159" />
            <path d="M380 200V122L490 97V164" />
          </g>

          <g className="zf-furniture">
            <path d="M155 171L246 143L322 162L229 193Z" />
            <path d="M155 171V190L229 213L322 181V162" />
            <path d="M229 193V213M166 192V205M310 185V198" />
            <path d="M350 160L421 138L477 151L405 175Z" />
            <path d="M350 160V175L405 191L477 166V151" />
            <path d="M405 175V191" />
          </g>

          <g className="zf-guides">
            <path d="M90 183L310 110L560 144" />
            <path d="M200 208V83M435 187V32" />
            <path d="M90 49L340 0M570 55V144" />
            <path d="M80 183L310 240" />
          </g>

          <g className="zf-annotations">
            <text x="10" y="18">FIG. 01</text>
            <text x="490" y="228">SPATIAL STUDY</text>
          </g>
        </svg>
      </div>

      <div className="zf-brand">
        <div className="zf-wordmark">zoe casa.</div>
        <p>SPACES WITH A SOUL.</p>
      </div>

      <div className="zf-links">
        <div className="zf-column">
          <h3>EXPLORE</h3>

          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>

        <div className="zf-column">
          <h3>CONNECT</h3>

          <a
            href="https://www.instagram.com/zoecasa.pk/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram <ArrowUpRight size={14} />
          </a>

          <a
            href="https://wa.me/923023815581"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp <ArrowUpRight size={14} />
          </a>

          <a href="mailto:info.zoecasa@gmail.com">
            Email <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="zf-column">
          <h3>THE STUDIO</h3>

          <address>
            Gulshan-e-Iqbal
            <br />
            Karachi, Pakistan
          </address>

          <a href="tel:+923023815581">
            +92 302 3815581
          </a>

          <a href="mailto:info.zoecasa@gmail.com">
            info.zoecasa@gmail.com
          </a>
        </div>
      </div>

      <div className="zf-bottom">
        <span>
          © {new Date().getFullYear()} ZOE CASA
        </span>

        <a href="#imagine" className="zf-back-top">
          BACK TO TOP <ArrowUp size={14} />
        </a>

        <span>DESIGNED WITH PURPOSE.</span>
      </div>
    </footer>
  )
}