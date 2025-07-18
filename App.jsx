import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import SignUpPage from "./components/SignUpPage";
import AdminDashboard from "./pages/AdminDashboard";
import ClientDashboard from "./pages/ClientDashboard";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ChatModal from "./components/ChatModal";
import ProfileModal from "./components/ProfileModal";
import NotificationsModal from "./components/NotificationsModal";

const App = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isSignup, setIsSignup] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // ✅ LOGIN HANDLER using localStorage "users"
  const handleLogin = (username, password) => {
    const users = JSON.parse(localStorage.getItem('users') || '{}');
    const user = users[username];

    if (user && user.password === password) {
      setCurrentUser({ username, role: capitalize(user.role) });
    } else {
      alert("Invalid username or password");
    }
  };

  // Capitalize role for dashboard match
  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  const handleLogout = () => {
    setCurrentUser(null);
    setIsSignup(false);
    setShowChat(false);
    setShowProfile(false);
    setShowNotifications(false);
  };

  const toggleModal = (type) => {
    if (type === "chat") setShowChat(prev => !prev);
    if (type === "profile") setShowProfile(prev => !prev);
    if (type === "notifications") setShowNotifications(prev => !prev);
  };

  if (!currentUser) {
    return isSignup ? (
      <SignUpPage onSignup={handleLogin} onBackToLogin={() => setIsSignup(false)} />
    ) : (
      <LoginPage onLogin={handleLogin} onNavigateToSignup={() => setIsSignup(true)} />
    );
  }

  const sharedProps = {
    onLogout: handleLogout,
    onShowChat: () => toggleModal("chat"),
    onShowProfile: () => toggleModal("profile"),
    onShowNotifications: () => toggleModal("notifications"),
  };

  return (
    <>
      {currentUser.role === "Admin" && <AdminDashboard {...sharedProps} />}
      {currentUser.role === "Client" && <ClientDashboard {...sharedProps} />}
      {currentUser.role === "Employee" && <EmployeeDashboard {...sharedProps} />}

      {showChat && <ChatModal onClose={() => setShowChat(false)} />}
      {showProfile && (
        <ProfileModal
          onClose={() => setShowProfile(false)}
          currentUserDemoName={currentUser.username}
          userRole={currentUser.role}
          currentUserId="local"
        />
      )}
      {showNotifications && <NotificationsModal onClose={() => setShowNotifications(false)} />}
    </>
  );
};

export default App;
