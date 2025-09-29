import { useState } from 'react';
import { FiUser, FiHome, FiMail, FiPhone, FiEdit2, FiSave, FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
const ProfilePage2 = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: 'Mr. Ajith Singh',
    email: 'ajith12@gmail.com',
    phone: '7634552107',
    flatNo: '2-102',
    address: 'Harmony Residency, Mumbai',
    role: 'Resident',
    joinDate: '2018-05-10',
    photo: 'https://www.shutterstock.com/image-photo/portrait-smiling-man-indian-origin-260nw-1862064466.jpg',
    qrData: 'residence-user:abhisharma-1-101'
  });

  const [editedUser, setEditedUser] = useState(user);
  const navigate = useNavigate();

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    setEditedUser(user);
  };

  const handleSave = () => {
    setUser(editedUser);
    setIsEditing(false);
  };

  const handleBack = () => {
    if (isEditing) {
      setIsEditing(false);
    } else {
      navigate('/user-homepage');
    }
  };
  
  

  const handleChange = (e) => {
    setEditedUser({ ...editedUser, [e.target.name]: e.target.value });
  };

  const styles = {
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
      fontFamily: "'Inter', sans-serif",
      background: 'linear-gradient(135deg, rgb(220, 196, 246), rgb(122, 100, 161))',
      minHeight: '100vh'
    },
    profileCard: {
      background: '#ffffff',
      borderRadius: '20px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.05)',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    },
    topSection: {
      display: 'flex',
      gap: '3rem',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    profileImage: {
      width: '170px',
      height: '150px',
      borderRadius: '50%',
      border: '3px solid #e2e8f0',
      boxShadow: '0 4px 24px rgba(99, 102, 241, 0.15)',
      objectFit: 'cover'
    },
    infoSection: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem'
    },
    topBar: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      marginBottom: '1rem'
    },
    backButton: {
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.5rem',
      color: '#6366f1'
    },
    fieldGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    label: {
      color: '#4b5563',
      fontSize: '0.95rem',
      fontWeight: '600'
    },
    fieldInput: {
      width: '100%',
      padding: '0.75rem',
      fontSize: '1rem',
      border: '1px solid #cbd5e1',
      borderRadius: '10px',
      backgroundColor: '#f8fafc'
    },
    fieldText: {
      color: '#334155',
      fontSize: '1.05rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    buttonContainer: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: '1rem'
    },
    button: {
      padding: '0.75rem 1.5rem',
      borderRadius: '12px',
      border: 'none',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '1rem'
    },
    editButton: {
      backgroundColor: '#6366f1',
      color: '#ffffff'
    },
    saveButton: {
      backgroundColor: '#6366f1',
      color: '#ffffff'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.profileCard}>
        {/* Top Section */}
        <div style={styles.topSection}>
          <div style={{ textAlign: 'center' }}>
            <img src={user.photo} alt="Profile" style={styles.profileImage} />
          </div>

          <div style={styles.infoSection}>
            <div style={styles.topBar}>
              <button style={styles.backButton} onClick={handleBack}>
                <FiArrowLeft />
              </button>
              <h1 style={{ color: '#1e293b', fontWeight: 600, fontSize: '1.8rem' }}>
                {user.name}
              </h1>
            </div>

            {isEditing ? (
              <>
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Name</label>
                  <input
                    style={styles.fieldInput}
                    name="name"
                    value={editedUser.name}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Flat No.</label>
                  <input
                    style={styles.fieldInput}
                    name="flatNo"
                    value={editedUser.flatNo}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Email</label>
                  <input
                    style={styles.fieldInput}
                    name="email"
                    value={editedUser.email}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Phone</label>
                  <input
                    style={styles.fieldInput}
                    name="phone"
                    value={editedUser.phone}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Address</label>
                  <input
                    style={styles.fieldInput}
                    name="address"
                    value={editedUser.address}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Role</label>
                  <input
                    style={styles.fieldInput}
                    name="role"
                    value={editedUser.role}
                    onChange={handleChange}
                  />
                </div>

                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Join Date</label>
                  <input
                    style={styles.fieldInput}
                    type="date"
                    name="joinDate"
                    value={editedUser.joinDate}
                    onChange={handleChange}
                  />
                </div>
              </>
            ) : (
              <>
                <div style={styles.fieldText}><FiHome /> Flat No: {user.flatNo}</div>
                <div style={styles.fieldText}><FiMail /> {user.email}</div>
                <div style={styles.fieldText}><FiPhone /> {user.phone}</div>
                <div style={styles.fieldText}>📍 {user.address}</div>
                <div style={styles.fieldText}>🧑‍💼 {user.role}</div>
                <div style={styles.fieldText}>📅 Joined on {new Date(user.joinDate).toLocaleDateString()}</div>
              </>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div style={styles.buttonContainer}>
          {isEditing ? (
            <button style={{ ...styles.button, ...styles.saveButton }} onClick={handleSave}>
              <FiSave style={{ marginRight: '8px' }} /> Save
            </button>
          ) : (
            <button style={{ ...styles.button, ...styles.editButton }} onClick={handleEditToggle}>
              <FiEdit2 style={{ marginRight: '8px' }} /> Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage2;
