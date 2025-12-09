function Notification({ notifications }) {
  try {
    return (
      <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-4 sm:right-4 space-y-2 z-50" data-name="notification" data-file="components/Notification.js">
        {notifications.map(notif => (
          <div
            key={notif.id}
            className={`px-3 sm:px-4 py-2 sm:py-3 rounded-lg shadow-lg flex items-center gap-2 sm:gap-3 animate-slide-in ${
              notif.type === 'success' ? 'bg-green-500 text-white' :
              notif.type === 'warning' ? 'bg-yellow-500 text-white' :
              'bg-red-500 text-white'
            }`}
          >
            <div className={`icon-${
              notif.type === 'success' ? 'check-circle' :
              notif.type === 'warning' ? 'alert-triangle' :
              'alert-circle'
            } text-lg sm:text-xl flex-shrink-0`}></div>
            <span className="text-sm sm:text-base font-medium">{notif.message}</span>
          </div>
        ))}
      </div>
    );
  } catch (error) {
    console.error('Notification component error:', error);
    return null;
  }
}