import React, { useState } from 'react'
import placement5 from '../assets/placement5.jpeg'

function ReadMore({ text, maxLength = 220, style }) {
  const [isExpanded, setIsExpanded] = useState(false)
  const shouldTruncate = text.length > maxLength
  const displayText = shouldTruncate && !isExpanded ? text.slice(0, maxLength).trim() + '...' : text

  return (
    <p style={style}>
      {displayText}
      {shouldTruncate && (
        <span
          onClick={() => setIsExpanded((s) => !s)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsExpanded((s) => !s) }}
          style={{ color: 'blue', cursor: 'pointer', marginLeft: 6 }}
        >
          {isExpanded ? ' Read less' : ' Read more'}
        </span>
      )}
    </p>
  )
}

const DirectorMessage = () => {
  const paragraph1 =
    'I take this opportunity to welcome you all as new members of Bharati Vidyapeeth family. As you are aware that Bharati Vidyapeeth’s Institute of Computer Applications and Management (BVICAM), New Delhi, was established in the year 1999 by Bharati Vidyapeeth, Pune, which has earned its own name through a large network of more than 150 Institutions all over country, particularly in Maharashtra. The Institute has started functioning with effect from the academic year 2002-2003, under affiliation of GGSIPU, New Delhi.'

  const paragraph2 =
    'We all understand that every new academic institute has to pass through a series of efforts and associated achievements before it is very well established in the society. Keeping in the mind, the objectives of un-matched academic excellence supported by adequate infrastructure and students’ caring trained faculty, it is taken up to endeavor continuously for creating better learning experiences to the student community. As a result, in such a short span of time, we could make this Institute as the Centre of Excellence having first preference by both Students and Industries.'

  return (
    <div style={styles.container}>
      {/* Left Image */}
      <div style={styles.imageBox}>
        <img src={placement5} alt="Director" style={styles.image} />
      </div>

      {/* Right Content */}
      <div style={styles.content}>
        <p style={styles.label}>DIRECTOR'S MESSAGE</p>

        <ReadMore text={paragraph1} maxLength={320} style={styles.message} />

        <ReadMore text={paragraph2} maxLength={320} style={styles.message} />

        <h3 style={styles.name}>Prof. M. N. Hoda</h3>
        <p style={styles.designation}>
          MCA, Ph.D, SMIEEE, SMACM,
          FIETE, FCSI, FIITP, LMISTE, LMISCA
          Director - BVICAM
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    gap: '90px',
    alignItems: 'center',
    padding: '80px',
    background: '#fff'
  },
  imageBox: {
    flex: '0 0 500px'
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: '12px',
    objectFit: 'cover'
  },
  content: {
    flex: 3,
    maxWidth: '900px'
  },
  label: {
    color: '#1e293b',
    fontWeight: 700,
    marginBottom: '8px'
  },
  message: {
    color: '#334155',
    lineHeight: 1.6,
    marginBottom: '20px'
  },
  readMore: {
    color: '#0ea5a4',
    textDecoration: 'none',
    display: 'inline-block',
    marginBottom: '12px'
  },
  name: {
    marginTop: '8px',
    marginBottom: '4px',
    color: '#0f172a'
  },
  designation: {
    color: '#475569',
    margin: 0
  }
}

export default DirectorMessage
