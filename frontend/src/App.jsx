import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Routes, Route } from 'react-router-dom';
import Register from './user-registration';
import MultiLogin from './MultiLogin';
import UserLogin from './user-login';
import SecretaryLogin from './secretary-login';
import SecurityLogin from './security-login';
import SecretaryDashboard from './secretary-homepage';
import SecurityDashboard from './security-homepage';
import UserProfile from './user-profile';
import ProfilePage1 from './security-user';
import ProfilePage2 from './user-profile2';
import PaymentPage from './Payment';
import BillPage from './bills';
import HomePage from './user-homepage';
import NotificationsPage from './NotificationPage';
import Notice from './notices';
import NoticeBoard from './NoticeBoard';
import FeedPage from './feed';
import SendReminderForm from './SendRemainderForm';
import ComplaintPage from './complaints';
import ResidentDirectory from './directory';
import ServicesPage from './services';
import Landpage from './landingpage';

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      
      <Routes>
        <Route path="/user-registration" element={<Register />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/" element={<MultiLogin />} />
        <Route path="/secretary-login" element={<SecretaryLogin />} />
        <Route path="/security-login" element={<SecurityLogin />} />
        <Route path="/secretary-homepage" element={<SecretaryDashboard />} />
        <Route path="/security-homepage" element={<SecurityDashboard />} />
        <Route path="/user-profile" element={<UserProfile />} />
        <Route path="/security-user" element={<ProfilePage1 />} />
        <Route path="/Payment" element={<PaymentPage />} />
        <Route path="/bills" element={<BillPage />} />
        <Route path="/user-homepage" element={<HomePage />} />
        <Route path="/user-profile2" element={<ProfilePage2 />} />
        <Route path="/NotificationPage" element={<NotificationsPage />} />
        <Route path="/notices" element={<Notice />} />
        <Route path="/NoticeBoard" element={<NoticeBoard />} />
        <Route path="/feed" element={<FeedPage/>}/>
        <Route path="/SendRemainderForm" element={<SendReminderForm/>}/>
        <Route path="/complaints" element={<ComplaintPage/>}/>
        <Route path="/directory" element={<ResidentDirectory/>}/>
        <Route path="/services" element={<ServicesPage/>}/>
        <Route path="/" element={<Landpage/>}/>
      </Routes>
    </>
  );
}

export default App;