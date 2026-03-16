import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-text animate-fade-up">
          <div className="badge">Award Winning Agency</div>
          <h1 className="hero-title">
            Crafting Digital <br />
            <span className="text-accent-gradient">Masterpieces</span>
          </h1>
          <p className="hero-subtitle text-secondary">
            We are a premium web development and design agency specializing in creating highly interactive, high-performance, and visually stunning digital products that elevate your brand.
          </p>
          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">View Our Work</a>
            <a href="#contact" className="btn btn-outline">Start a Project</a>
          </div>
        </div>
        
        <div className="hero-visual animate-fade-up delay-200">
          <div className="visual-card glass-panel">
            <div className="browser-dots">
              <span></span><span></span><span></span>
            </div>
            <div className="visual-code">
              <pre><code>
<span className="code-keyword">const</span> agency = &#123;<br/>
&nbsp;&nbsp;name: <span className="code-string">'Nexus'</span>,<br/>
&nbsp;&nbsp;focus: [<span className="code-string">'Design'</span>, <span className="code-string">'Engineering'</span>],<br/>
&nbsp;&nbsp;mission: <span className="code-string">'Empower Brands'</span><br/>
&#125;;<br/>
<br/>
agency.build(<span className="code-string">'Future'</span>);
              </code></pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
