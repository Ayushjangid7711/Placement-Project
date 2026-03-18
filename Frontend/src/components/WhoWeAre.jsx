import React from 'react';
import placement6 from '../assets/placement6.webp';

const WhoWeAre = () => {
  return (
    <section style={styles.container}>
      {/* Left Content */}
      <div style={styles.text}>
        <span style={styles.label}>WHO WE ARE</span>

        <h2 style={styles.title}>Office of Career Services</h2>

        <p style={styles.paragraph}>
          Bharati Vidyapeeth's Institute of Computers Applications and Management (BVICAM), New Delhi, is one of the 187 institutions under Bharati Vidyapeeth, Pune. With a clear vision and mission to serve the cause of higher education in India, the Institute started conducting Master of Computer Applications (MCA) programme with effect from the Academic year 2002-2003. The Institute is affiliated to Guru Gobind Singh Indraprastha University (GGSIPU), Sector 16C Dwarka, New Delhi-78. The Institute is also approved by the All India Council for Technical Education (AICTE), Ministry of HRD, Government. of India, New Delhi. BVICAM, New Delhi, is the first choice of students and parents for MCA admission, in Northern India and many of the Top Rankers from the CET of GGSIP University join BVICAM.


        </p>

        <p style={styles.paragraph}>
          BVICAM is centrally located at A-4, Paschim Vihar, adjacent to Paschim Vihar (East) DMRC Metro Station, National Highway No. 10, Rohtak Road, New Delhi, in its own state of the art sprawling campus. It is well poised with spacious parking areas with an excellent surrounding pollution free and healthy environment. The campus incorporates amenities like Conference Hall, Auditorium, Amphitheatre, modern Computer Resource Centre, well stocked Library, Student's Hostel, Guest House, In-house Banking facility, Indoor and Outdoor games facility, aesthetically designed Canteen in an open-air ambience, etc.
        </p>
      </div>

      {/* Right Image */}
      <div style={styles.imageBox}>
        <img src={placement6} alt="OCS Team" style={styles.image} />
      </div>
    </section>
  );
};



const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
    padding: '60px 80px',
    flexWrap: 'wrap'
  },
  text: {
    flex: 1,
    minWidth: 280
  },
  label: {
    display: 'inline-block',
    fontSize: 14,
    letterSpacing: 2,
    padding: '8px 16px',
    background: 'linear-gradient(to right, #7db9ff, #ffb199)',
    color: '#fff',
    fontWeight: 600,
    marginBottom: 16
  },
  title: {
    fontSize: 50,
    color: '#0a2a66',
    marginBottom: 20
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 1.7,
    color: '#555',
    marginBottom: 16
  },
  imageBox: {
    flex: 1,
    minWidth: 300
  },
  image: {
    width: '100%',
    height: '300px',
    borderRadius: 12,
    objectFit: 'cover'
  }
};

export default WhoWeAre;