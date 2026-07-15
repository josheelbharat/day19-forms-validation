// ══════════════════════════════════════
// Search & Filter Form
// Uncontrolled + controlled mix
// ══════════════════════════════════════

import { useState, useEffect, useRef } from 'react'

const JOBS = [
  { id:1, title:'Junior React Developer',      company:'TechCorp Bangalore',  salary:'₹3.5 LPA', type:'Full-time', remote:false, exp:'0-1 yr',  skills:['React','JavaScript','HTML'] },
  { id:2, title:'Full Stack Developer',        company:'StartupHub Mumbai',   salary:'₹5 LPA',   type:'Full-time', remote:true,  exp:'0-2 yr',  skills:['React','Node.js','MySQL'] },
  { id:3, title:'Frontend Developer',          company:'WebAgency Delhi',     salary:'₹4 LPA',   type:'Full-time', remote:false, exp:'0-1 yr',  skills:['React','CSS','JavaScript'] },
  { id:4, title:'React Native Developer',      company:'MobileFirst Pune',    salary:'₹4.5 LPA', type:'Full-time', remote:false, exp:'1-2 yr',  skills:['React Native','JavaScript'] },
  { id:5, title:'Node.js Backend Developer',   company:'APIBuilders Chennai', salary:'₹4 LPA',   type:'Full-time', remote:true,  exp:'0-1 yr',  skills:['Node.js','Express','MongoDB'] },
  { id:6, title:'MERN Stack Developer',        company:'FullStack Co Hyderabad',salary:'₹6 LPA', type:'Full-time', remote:true,  exp:'1-2 yr',  skills:['React','Node.js','MongoDB'] },
  { id:7, title:'UI Developer Intern',         company:'DesignStudio Noida',  salary:'₹2 LPA',   type:'Internship',remote:false, exp:'Fresher', skills:['HTML','CSS','JavaScript'] },
  { id:8, title:'Software Engineer Trainee',   company:'IT Services Guwahati',salary:'₹3 LPA',   type:'Full-time', remote:false, exp:'Fresher', skills:['React','SQL','Python'] },
]

function SearchForm() {
  const [query,   setQuery  ] = useState('')
  const [type,    setType   ] = useState('All')
  const [remote,  setRemote ] = useState('All')
  const [expFilter, setExpFilter] = useState('All')
  const [results, setResults] = useState(JOBS)
  const [selected, setSelected] = useState(null)
  const searchRef = useRef(null)

  // Focus search on mount
  useEffect(() => { searchRef.current?.focus() }, [])

  // Filter whenever any filter changes
  useEffect(() => {
    const filtered = JOBS.filter(job => {
      const matchQuery  = !query || job.title.toLowerCase().includes(query.toLowerCase()) || job.company.toLowerCase().includes(query.toLowerCase()) || job.skills.some(s => s.toLowerCase().includes(query.toLowerCase()))
      const matchType   = type   === 'All' || job.type === type
      const matchRemote = remote === 'All' || (remote === 'Remote' ? job.remote : !job.remote)
      const matchExp    = expFilter === 'All' || job.exp === expFilter
      return matchQuery && matchType && matchRemote && matchExp
    })
    setResults(filtered)
    setSelected(null)
  }, [query, type, remote, expFilter])

  const expOptions  = ['All', 'Fresher', '0-1 yr', '0-2 yr', '1-2 yr']
  const typeOptions = ['All', 'Full-time', 'Internship']

  return (
    <div style={styles.wrap}>

      {/* SEARCH + FILTERS */}
      <div style={styles.filtersPanel}>
        <input
          ref={searchRef}
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="🔍 Search by title, company, or skill..."
          style={styles.searchInput}
        />

        <div style={styles.filterGroup}>
          <p style={styles.filterLabel}>Job Type</p>
          {typeOptions.map(t => (
            <button
              key={t}
              style={{ ...styles.filterBtn, ...(type === t ? styles.filterBtnActive : {}) }}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div style={styles.filterGroup}>
          <p style={styles.filterLabel}>Work Mode</p>
          {['All','Remote','On-site'].map(r => (
            <button
              key={r}
              style={{ ...styles.filterBtn, ...(remote === r ? styles.filterBtnActive : {}) }}
              onClick={() => setRemote(r)}
            >
              {r}
            </button>
          ))}
        </div>

        <div style={styles.filterGroup}>
          <p style={styles.filterLabel}>Experience</p>
          {expOptions.map(e => (
            <button
              key={e}
              style={{ ...styles.filterBtn, ...(expFilter === e ? styles.filterBtnActive : {}) }}
              onClick={() => setExpFilter(e)}
            >
              {e}
            </button>
          ))}
        </div>

        <button
          style={styles.clearBtn}
          onClick={() => { setQuery(''); setType('All'); setRemote('All'); setExpFilter('All') }}
        >
          Clear All Filters
        </button>
      </div>

      {/* RESULTS */}
      <div style={styles.resultsPanel}>
        <p style={styles.resultCount}>
          <strong>{results.length}</strong> jobs found
          {query && ` for "${query}"`}
        </p>

        <div style={styles.jobList}>
          {results.length === 0 ? (
            <div style={styles.noResults}>
              <p style={{ fontSize:'24px', marginBottom:'8px' }}>😕</p>
              <p style={{ fontWeight:'700' }}>No jobs found</p>
              <p style={{ fontSize:'13px', color:'#6B7280' }}>Try adjusting your filters</p>
            </div>
          ) : results.map(job => (
            <div
              key={job.id}
              style={{ ...styles.jobCard, ...(selected?.id === job.id ? styles.jobCardSelected : {}) }}
              onClick={() => setSelected(job)}
            >
              <div style={styles.jobHeader}>
                <div>
                  <h4 style={styles.jobTitle}>{job.title}</h4>
                  <p style={styles.jobCompany}>{job.company}</p>
                </div>
                <div style={styles.jobMeta}>
                  <span style={styles.jobSalary}>{job.salary}</span>
                  {job.remote && <span style={styles.remoteBadge}>🌐 Remote</span>}
                </div>
              </div>
              <div style={styles.jobTags}>
                <span style={styles.jobType}>{job.type}</span>
                <span style={styles.jobExp}>{job.exp}</span>
                {job.skills.map(s => (
                  <span key={s} style={{ ...styles.skillTag, ...(query && s.toLowerCase().includes(query.toLowerCase()) ? styles.skillTagMatch : {}) }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div style={styles.jobDetail}>
            <div style={styles.jobDetailHeader}>
              <div>
                <h3 style={{ fontSize:'18px', fontWeight:'800' }}>{selected.title}</h3>
                <p style={{ fontSize:'14px', color:'#6B7280' }}>{selected.company}</p>
              </div>
              <button style={styles.applyBtn}>Apply Now →</button>
            </div>
            <div style={styles.jobDetailGrid}>
              <div><p style={styles.detailLabel}>Salary</p><p style={styles.detailVal}>{selected.salary}</p></div>
              <div><p style={styles.detailLabel}>Type</p><p style={styles.detailVal}>{selected.type}</p></div>
              <div><p style={styles.detailLabel}>Experience</p><p style={styles.detailVal}>{selected.exp}</p></div>
              <div><p style={styles.detailLabel}>Work Mode</p><p style={styles.detailVal}>{selected.remote ? '🌐 Remote' : '🏢 On-site'}</p></div>
            </div>
            <div>
              <p style={styles.detailLabel}>Required Skills</p>
              <div style={{ display:'flex', gap:'6px', flexWrap:'wrap', marginTop:'6px' }}>
                {selected.skills.map(s => (
                  <span key={s} style={{ ...styles.skillTag, fontSize:'13px', padding:'4px 12px' }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  )
}

const styles = {
  wrap:             { display:'grid', gridTemplateColumns:'240px 1fr', gap:'20px', alignItems:'start' },
  filtersPanel:     { background:'#fff', border:'1px solid #E5E7EB', borderRadius:'14px', padding:'20px', display:'flex', flexDirection:'column', gap:'16px', position:'sticky', top:'20px' },
  searchInput:      { width:'100%', padding:'10px 14px', border:'2px solid #E5E7EB', borderRadius:'8px', fontFamily:'inherit', fontSize:'14px', outline:'none', transition:'border-color 0.2s' },
  filterGroup:      { display:'flex', flexDirection:'column', gap:'6px' },
  filterLabel:      { fontSize:'11px', fontWeight:'700', color:'#6B7280', textTransform:'uppercase', letterSpacing:'0.5px' },
  filterBtn:        { padding:'7px 14px', background:'#F8FAFC', border:'1px solid #E5E7EB', borderRadius:'8px', fontSize:'13px', fontWeight:'600', cursor:'pointer', fontFamily:'inherit', color:'#6B7280', textAlign:'left' },
  filterBtnActive:  { background:'#1D9E75', color:'#fff', borderColor:'#1D9E75' },
  clearBtn:         { padding:'8px', background:'#FCEBEB', color:'#A32D2D', border:'none', borderRadius:'8px', fontSize:'12px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit' },
  resultsPanel:     { display:'flex', flexDirection:'column', gap:'12px' },
  resultCount:      { fontSize:'13px', color:'#6B7280' },
  jobList:          { display:'flex', flexDirection:'column', gap:'10px' },
  noResults:        { textAlign:'center', padding:'40px', background:'#fff', borderRadius:'12px', border:'1px solid #E5E7EB' },
  jobCard:          { background:'#fff', border:'1px solid #E5E7EB', borderRadius:'12px', padding:'18px', cursor:'pointer', transition:'all 0.2s' },
  jobCardSelected:  { borderColor:'#1D9E75', boxShadow:'0 0 0 2px rgba(29,158,117,0.2)' },
  jobHeader:        { display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'10px' },
  jobTitle:         { fontSize:'15px', fontWeight:'700', marginBottom:'3px' },
  jobCompany:       { fontSize:'13px', color:'#6B7280' },
  jobMeta:          { display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'4px' },
  jobSalary:        { fontSize:'14px', fontWeight:'800', color:'#1D9E75' },
  remoteBadge:      { fontSize:'11px', fontWeight:'700', background:'#E1F5EE', color:'#1D9E75', padding:'2px 8px', borderRadius:'50px' },
  jobTags:          { display:'flex', flexWrap:'wrap', gap:'6px' },
  jobType:          { fontSize:'11px', fontWeight:'700', background:'#E6F1FB', color:'#185FA5', padding:'2px 8px', borderRadius:'50px' },
  jobExp:           { fontSize:'11px', fontWeight:'700', background:'#FAEEDA', color:'#BA7517', padding:'2px 8px', borderRadius:'50px' },
  skillTag:         { fontSize:'11px', fontWeight:'600', background:'#F8FAFC', color:'#6B7280', padding:'2px 8px', borderRadius:'50px', border:'1px solid #E5E7EB' },
  skillTagMatch:    { background:'#E1F5EE', color:'#1D9E75', borderColor:'rgba(29,158,117,0.3)' },
  jobDetail:        { background:'#F8FAFC', border:'1px solid #E5E7EB', borderRadius:'12px', padding:'20px', display:'flex', flexDirection:'column', gap:'16px', animation:'fadeIn 0.3s ease' },
  jobDetailHeader:  { display:'flex', justifyContent:'space-between', alignItems:'flex-start' },
  applyBtn:         { padding:'10px 20px', background:'#1D9E75', color:'#fff', border:'none', borderRadius:'8px', fontSize:'14px', fontWeight:'700', cursor:'pointer', fontFamily:'inherit', whiteSpace:'nowrap' },
  jobDetailGrid:    { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' },
  detailLabel:      { fontSize:'11px', fontWeight:'700', color:'#6B7280', textTransform:'uppercase', letterSpacing:'0.5px', marginBottom:'3px' },
  detailVal:        { fontSize:'14px', fontWeight:'600' },
}

export default SearchForm