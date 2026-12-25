import { Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout.jsx';
import ConsoleLayout from './layouts/ConsoleLayout.jsx';
import { RequireRole } from './components/ui.jsx';

import EventList from './pages/EventList.jsx';
import EventDetail from './pages/EventDetail.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Payment from './pages/Payment.jsx';
import PaymentResult from './pages/PaymentResult.jsx';
import Profile from './pages/member/Profile.jsx';
import MyRegistrations from './pages/member/MyRegistrations.jsx';
import OrderDetail from './pages/member/OrderDetail.jsx';
import MyTicket from './pages/member/MyTicket.jsx';
import OrganizerEvents from './pages/organizer/OrganizerEvents.jsx';
import EventEditor from './pages/organizer/EventEditor.jsx';
import Participants from './pages/organizer/Participants.jsx';
import CheckIn from './pages/organizer/CheckIn.jsx';
import Members from './pages/admin/Members.jsx';
import AdminEvents from './pages/admin/AdminEvents.jsx';
import Reconciliation from './pages/admin/Reconciliation.jsx';
import NotFound from './pages/NotFound.jsx';

const MEMBER = ['runner', 'organizer'];

// 路由對應網站地圖的頁面編號（W01～W17）
export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {/* 1. 首頁與報名流程 */}
        <Route path="/" element={<EventList />} /> {/* W01 首頁／活動列表 */}
        <Route path="/events/:eventId" element={<EventDetail />} /> {/* W02 活動詳情 */}
        <Route path="/login" element={<Login />} /> {/* W03 登入、註冊／忘記密碼、信箱驗證 */}
        <Route path="/events/:eventId/register" element={<RequireRole roles={MEMBER}><Register /></RequireRole>} /> {/* W04 報名表單 */}
        <Route path="/orders/:orderId/pay" element={<RequireRole roles={MEMBER}><Payment /></RequireRole>} /> {/* W05 付款頁 */}
        <Route path="/orders/:orderId/result" element={<RequireRole roles={MEMBER}><PaymentResult /></RequireRole>} /> {/* W06 付款結果頁 */}

        {/* 3. 會員中心 */}
        <Route path="/member/profile" element={<RequireRole roles={MEMBER}><Profile /></RequireRole>} /> {/* W07 個人資料與主辦單位資料 */}
        <Route path="/member/registrations" element={<RequireRole roles={MEMBER}><MyRegistrations /></RequireRole>} /> {/* W08 我的報名紀錄 */}
        <Route path="/member/orders/:orderId" element={<RequireRole roles={MEMBER}><OrderDetail /></RequireRole>} /> {/* W09 訂單詳情與取消退款 */}
        <Route path="/member/tickets/:ticketId" element={<RequireRole roles={MEMBER}><MyTicket /></RequireRole>} /> {/* W10 我的電子票券 */}
        <Route path="*" element={<NotFound />} />
      </Route>

      {/* 4. 主辦方後台 */}
      <Route element={<RequireRole roles={['organizer']}><ConsoleLayout area="organizer" /></RequireRole>}>
        <Route path="/organizer/events" element={<OrganizerEvents />} /> {/* W11 我的活動列表 */}
        <Route path="/organizer/events/new" element={<EventEditor />} /> {/* W12 活動與組別編輯（新增） */}
        <Route path="/organizer/events/:eventId/edit" element={<EventEditor />} /> {/* W12 活動與組別編輯 */}
        <Route path="/organizer/events/:eventId/participants" element={<Participants />} /> {/* W13 參賽名單 */}
        <Route path="/organizer/events/:eventId/checkin" element={<CheckIn />} /> {/* W14 現場報到 */}
      </Route>

      {/* 5. 平台管理後台 */}
      <Route element={<RequireRole roles={['admin']}><ConsoleLayout area="admin" /></RequireRole>}>
        <Route path="/admin/members" element={<Members />} /> {/* W15 會員管理 */}
        <Route path="/admin/events" element={<AdminEvents />} /> {/* W16 活動管理 */}
        <Route path="/admin/orders" element={<Reconciliation />} /> {/* W17 訂單與金流對帳 */}
      </Route>
    </Routes>
  );
}
