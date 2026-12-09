import { useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Bell, Check, ChevronDown, Compass, Flame,
  Heart, Menu, MoreHorizontal, Search, ShieldCheck, SlidersHorizontal,
  Sparkles, Wallet, X
} from 'lucide-react';

const art = {
  red: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85',
  city: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85',
  fashion: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
  sound: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1000&q=85',
  chrome: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1000&q=85',
  abstract: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1000&q=85',
  a1: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=85',
  a2: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85',
  a3: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=300&q=85',
  a4: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85'
};

const seedDrops = [
  { id: 1, title: 'Red Synthetic', creator: 'Kim Imi', handle: '@kimimi', price: 0.18, bids: 8, category: 'Digital art', image: art.red, avatar: art.a1, ending: '01h 24m', description: 'A study of identity in a synthetic world. A limited digital collectible about the relationship between people and the tools they create.' },
  { id: 2, title: 'After the Noise', creator: 'Milo James', handle: '@miloj', price: 0.28, bids: 12, category: 'Photography', image: art.city, avatar: art.a2, ending: '03h 10m', description: 'A quiet moment between two loud cities, captured as a one-of-one digital photograph.' },
  { id: 3, title: 'Soft Signals #08', creator: 'Nia Studio', handle: '@niastudio', price: 0.23, bids: 5, category: 'Fashion', image: art.fashion, avatar: art.a3, ending: '05h 42m', description: 'An editorial frame from the Soft Signals collection, exploring movement, texture, and expression.' },
  { id: 4, title: 'Frequency 001', creator: 'John Mikel', handle: '@johnmikel', price: 0.32, bids: 16, category: 'Music', image: art.sound, avatar: art.a4, ending: '08h 05m', description: 'A visual companion to an unreleased sound experiment. Made for collectors who listen differently.' },
  { id: 5, title: 'Chrome Dreams', creator: 'Ari Vale', handle: '@arivale', price: 0.41, bids: 19, category: 'Digital art', image: art.chrome, avatar: art.a1, ending: '11h 18m', description: 'A bright, metallic world built from reflections, memory, and digital material.' },
  { id: 6, title: 'Midnight Bloom', creator: 'Luca Ray', handle: '@lucaray', price: 0.15, bids: 4, category: 'Photography', image: art.abstract, avatar: art.a2, ending: '1d 02h', description: 'A fragment of colour and light collected from the edges of the night.' }
];

const creators = [
  { name: 'John Mikel', handle: '@johnmikel', role: 'Visual storyteller', followers: '24.8k', avatar: art.a4 },
  { name: 'Kim Imi', handle: '@kimimi', role: 'Digital artist', followers: '18.2k', avatar: art.a1 },
  { name: 'Nia Studio', handle: '@niastudio', role: 'Fashion creator', followers: '12.6k', avatar: art.a3 },
  { name: 'Milo James', handle: '@miloj', role: 'Photographer', followers: '9.4k', avatar: art.a2 }
];

const categories = ['All drops', 'Digital art', 'Photography', 'Fashion', 'Music'];
const navItems = [
  { label: 'Explore', icon: Compass },
  { label: 'Following', icon: Flame },
  { label: 'Saved', icon: Heart }
];

function Avatar({ src, alt, size = 'md' }) {
  return <img className={'avatar avatar-' + size} src={src} alt={alt} />;
}

export default function App() {
  const [drops, setDrops] = useState(seedDrops);
  const [activeTab, setActiveTab] = useState('Explore');
  const [category, setCategory] = useState('All drops');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(1);
  const [saved, setSaved] = useState([3]);
  const [following, setFollowing] = useState(['@kimimi', '@johnmikel']);
  const [sort, setSort] = useState('Most popular');
  const [bidOpen, setBidOpen] = useState(false);
  const [bidAmount, setBidAmount] = useState('0.20');
  const [toast, setToast] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const selected = drops.find((item) => item.id === selectedId) || drops[0];

  const visibleDrops = useMemo(() => {
    let list = drops.slice();
    if (activeTab === 'Saved') list = list.filter((item) => saved.includes(item.id));
    if (activeTab === 'Following') list = list.filter((item) => following.includes(item.handle));
    if (category !== 'All drops') list = list.filter((item) => item.category === category);
    const term = query.trim().toLowerCase();
    if (term) list = list.filter((item) =>
      [item.title, item.creator, item.category].some((value) => value.toLowerCase().includes(term))
    );
    if (sort === 'Price: low to high') list.sort((a, b) => a.price - b.price);
    if (sort === 'Most bids') list.sort((a, b) => b.bids - a.bids);
    return list;
  }, [drops, activeTab, saved, following, category, query, sort]);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(window.creatorBidToast);
    window.creatorBidToast = window.setTimeout(() => setToast(''), 2800);
  };

  const toggleSaved = (id) => {
    const exists = saved.includes(id);
    setSaved((current) => exists ? current.filter((item) => item !== id) : [...current, id]);
    notify(exists ? 'Removed from your saved drops' : 'Added to your saved drops');
  };

  const toggleFollow = (handle) => {
    const exists = following.includes(handle);
    setFollowing((current) => exists ? current.filter((item) => item !== handle) : [...current, handle]);
    notify(exists ? 'Creator unfollowed' : 'You are now following this creator');
  };

  const placeDemoBid = (event) => {
    event.preventDefault();
    const amount = Number(bidAmount);
    if (!Number.isFinite(amount) || amount <= selected.price) {
      notify('Enter a bid higher than ' + selected.price.toFixed(2) + ' ETH');
      return;
    }
    setDrops((current) => current.map((item) =>
      item.id === selected.id ? { ...item, price: amount, bids: item.bids + 1 } : item
    ));
    setBidOpen(false);
    notify('Demo bid recorded locally — no wallet transaction was sent');
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('All drops');
    setActiveTab('Explore');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); clearFilters(); }}>
          <span className="brand-mark"><i /></span>
          <span>creator<span className="green">bid</span></span>
        </a>

        <nav className="top-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={'nav-link ' + (activeTab === label ? 'active' : '')} onClick={() => setActiveTab(label)}>
              <Icon size={16} />{label}
              {label === 'Saved' && saved.length > 0 && <em>{saved.length}</em>}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <span className="preview-pill"><i /> Preview mode</span>
          <button className="icon-button notification" aria-label="Notifications" onClick={() => notify('You are all caught up')}><Bell size={18} /></button>
          <button className="wallet-button" onClick={() => notify('Wallet connection is not configured in this demo')}><Wallet size={16} />Connect wallet</button>
          <button className="icon-button menu-toggle" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><Menu size={19} /></button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => { setActiveTab(label); setMenuOpen(false); }}><Icon size={17} />{label}</button>
          ))}
        </div>
      )}

      <main className="workspace">
        <aside className="left-rail">
          <span className="rail-label">WORKSPACE</span>
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} className={'rail-link ' + (activeTab === label ? 'active' : '')} onClick={() => setActiveTab(label)}>
              <Icon size={18} /><span>{label}</span>{label === 'Saved' && <small>{saved.length}</small>}
            </button>
          ))}
          <div className="rail-divider" />
          <span className="rail-label">YOUR ACCOUNT</span>
          <div className="profile-row">
            <Avatar src={art.a1} alt="Guest collector" />
            <div><strong>Guest collector</strong><span>Preview account</span></div>
            <MoreHorizontal size={17} />
          </div>
          <div className="rail-bottom">
            <div className="help-card"><Sparkles size={16} /><span>New to CreatorBid?</span><ArrowRight size={15} /></div>
            <small>CREATORBID © 2026</small>
          </div>
        </aside>

        <section className="feed-column">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><i />THE CREATOR ECONOMY, REIMAGINED</div>
              <h1>{activeTab === 'Saved' ? 'YOUR SAVED DROPS' : activeTab === 'Following' ? 'YOUR CREATOR FEED' : 'TOP INFLUENCERS'}<span className="green">.</span></h1>
              <p>{activeTab === 'Saved' ? 'The pieces you want to keep close.' : activeTab === 'Following' ? 'Fresh work from the creators you follow.' : 'Discover creators. Collect their culture.'}</p>
            </div>
            <div className="curated"><span>CURATED FOR YOU</span><strong><Sparkles size={15} />01 / 06</strong></div>
          </div>

          <div className="search-row">
            <div className="search-box">
              <Search size={18} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search drops, creators, categories..." aria-label="Search marketplace" />
              {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
              <kbd>⌘ K</kbd>
            </div>
            <button className="sort-button" onClick={() => setSort(sort === 'Most popular' ? 'Price: low to high' : sort === 'Price: low to high' ? 'Most bids' : 'Most popular')}>
              <SlidersHorizontal size={16} /><span>Sort</span><ChevronDown size={14} />
            </button>
          </div>

          <div className="category-row">
            <div className="category-list">
              {categories.map((item) => (
                <button key={item} className={'category-chip ' + (category === item ? 'active' : '')} onClick={() => setCategory(item)}>{item}</button>
              ))}
            </div>
            <span className="sort-caption">↕ {sort}</span>
          </div>

          {activeTab === 'Following' && (
            <div className="following-strip">
              <div><span className="mini-label">YOUR CIRCLE</span><strong>Creators you follow</strong></div>
              {creators.filter((creator) => following.includes(creator.handle)).map((creator) => (
                <button key={creator.handle} onClick={() => setQuery(creator.name)}><Avatar src={creator.avatar} alt={creator.name} size="sm" />{creator.name}</button>
              ))}
              {following.length === 0 && <span className="empty-inline">Follow a creator to see their drops here.</span>}
            </div>
          )}

          <div className="section-heading">
            <div><span className="mini-label">THE LATEST FINDS</span><h2>Featured drops <sup>{String(visibleDrops.length).padStart(2, '0')}</sup></h2></div>
            <button onClick={clearFilters}>View all <ArrowRight size={15} /></button>
          </div>

          {visibleDrops.length > 0 ? (
            <div className="drop-grid">
              {visibleDrops.map((drop, index) => (
                <article key={drop.id} className={'drop-card ' + (selectedId === drop.id ? 'selected' : '')}>
                  <button className="drop-art" onClick={() => setSelectedId(drop.id)} aria-label={'View ' + drop.title}>
                    <img src={drop.image} alt={drop.title} loading="lazy" />
                    <span className="art-index">0{index + 1}</span>
                    <span className="art-open"><ArrowUpRight size={16} /></span>
                    <span className="art-category">{drop.category}</span>
                  </button>
                  <div className="drop-info">
                    <div className="drop-title-line">
                      <div><h3>{drop.title}</h3><div className="creator-line"><Avatar src={drop.avatar} alt={drop.creator} size="xs" />by {drop.creator}</div></div>
                      <button className={'save-button ' + (saved.includes(drop.id) ? 'saved' : '')} onClick={() => toggleSaved(drop.id)} aria-label={saved.includes(drop.id) ? 'Remove from saved' : 'Save drop'}>
                        <Heart size={17} fill={saved.includes(drop.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="drop-meta">
                      <div><span>Current bid</span><strong>{drop.price.toFixed(2)} <small>ETH</small></strong></div>
                      <div className="bid-count"><span>{drop.bids} bids</span><span>↗ {drop.ending}</span></div>
                    </div>
                    <button className="card-select" onClick={() => setSelectedId(drop.id)}>{selectedId === drop.id ? 'Selected' : 'View details'}<ArrowRight size={14} /></button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><Search size={23} /></div>
              <h3>No drops found</h3>
              <p>Try another search or clear your filters to explore more work.</p>
              <button onClick={clearFilters}>Clear filters <ArrowRight size={14} /></button>
            </div>
          )}
          <div className="load-more"><i />YOU'RE ALL CAUGHT UP<i /></div>
        </section>

        <aside className="detail-column">
          <div className="detail-topline"><span className="mini-label">DROP SPOTLIGHT</span><button className="icon-button" aria-label="More details" onClick={() => notify('You are viewing the selected drop')}><MoreHorizontal size={19} /></button></div>
          <div className="spotlight-art">
            <img src={selected.image} alt={selected.title} />
            <div className="spotlight-shade" />
            <span className="auction-pill"><i />LIVE AUCTION</span>
            <button className={'spotlight-save ' + (saved.includes(selected.id) ? 'saved' : '')} onClick={() => toggleSaved(selected.id)} aria-label="Save selected drop">
              <Heart size={18} fill={saved.includes(selected.id) ? 'currentColor' : 'none'} />
            </button>
            <div className="spotlight-title"><span>CREATOR DROP / 00{selected.id}</span><h2>{selected.title}</h2></div>
          </div>
          <div className="spotlight-creator">
            <Avatar src={selected.avatar} alt={selected.creator} size="lg" />
            <div><strong>{selected.creator}<ShieldCheck size={14} /></strong><span>{selected.handle}</span></div>
            <button className={'follow-button ' + (following.includes(selected.handle) ? 'following' : '')} onClick={() => toggleFollow(selected.handle)}>
              {following.includes(selected.handle) ? <><Check size={13} />Following</> : 'Follow'}
            </button>
          </div>
          <p className="description">{selected.description}</p>
          <div className="spotlight-stats">
            <div><span>CURRENT BID</span><strong>{selected.price.toFixed(2)} <small>ETH</small></strong></div>
            <div><span>TOTAL BIDS</span><strong>{String(selected.bids).padStart(2, '0')}</strong></div>
            <div><span>ENDS IN</span><strong className="green">{selected.ending}</strong></div>
          </div>
          <button className="primary-cta" onClick={() => { setBidAmount((selected.price + 0.02).toFixed(2)); setBidOpen(true); }}>Place a bid <ArrowRight size={18} /></button>
          <div className="detail-note"><ShieldCheck size={14} />Demo marketplace · bids stay in this browser session</div>
          <div className="detail-divider" />
          <div className="creator-callout">
            <div><span className="mini-label">ARE YOU A CREATOR?</span><strong>Your work deserves a marketplace.</strong></div>
            <button onClick={() => notify('Creator onboarding will be available when a backend is connected')} aria-label="Creator onboarding"><ArrowRight size={17} /></button>
          </div>
        </aside>
      </main>

      <footer className="mobile-bottom-nav">
        {navItems.map(({ label, icon: Icon }) => (
          <button key={label} className={activeTab === label ? 'active' : ''} onClick={() => setActiveTab(label)}><Icon size={19} /><span>{label}</span></button>
        ))}
      </footer>

      {bidOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setBidOpen(false); }}>
          <form className="bid-modal" onSubmit={placeDemoBid}>
            <div className="modal-head"><div><span className="mini-label">MAKE IT YOURS</span><h2>Place a bid</h2></div><button type="button" className="icon-button" onClick={() => setBidOpen(false)} aria-label="Close dialog"><X size={18} /></button></div>
            <div className="modal-drop"><img src={selected.image} alt="" /><div><strong>{selected.title}</strong><span>by {selected.creator}</span></div><b>{selected.price.toFixed(2)} ETH</b></div>
            <label className="field-label" htmlFor="bid-amount">Your bid <span>ETH</span></label>
            <div className="bid-input"><input id="bid-amount" type="number" min={selected.price + 0.001} step="0.001" value={bidAmount} onChange={(event) => setBidAmount(event.target.value)} required /><span>ETH</span></div>
            <div className="bid-hint"><span>Minimum next bid</span><strong>{(selected.price + 0.01).toFixed(2)} ETH</strong></div>
            <button className="primary-cta modal-submit" type="submit">Confirm demo bid <ArrowRight size={17} /></button>
            <p className="modal-disclaimer"><ShieldCheck size={14} />Preview only. No wallet is connected and no blockchain transaction will be sent.</p>
          </form>
        </div>
      )}

      {toast && <div className="toast" role="status"><span><Check size={14} /></span>{toast}<button onClick={() => setToast('')} aria-label="Dismiss notification"><X size={14} /></button></div>}
    </div>
  );
}
