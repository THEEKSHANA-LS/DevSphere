import { createContext, useContext, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { useSelector, useDispatch } from 'react-redux';
import { addNotification } from '@/store/slices/notificationSlice';
import toast from 'react-hot-toast';

const SocketContext = createContext(null);

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const { user, isAuthenticated } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    if (isAuthenticated && user) {
      socketRef.current = io('/', {
        auth: { token: document.cookie.split('token=')[1]?.split(';')[0] },
        withCredentials: true,
      });

      socketRef.current.on('notification:new', (data) => {
        dispatch(addNotification({ ...data, _id: Date.now(), read: false, createdAt: new Date() }));
        toast(data.message, { icon: '🔔', duration: 4000 });
      });

      return () => {
        socketRef.current?.disconnect();
      };
    }
  }, [isAuthenticated, user, dispatch]);

  return (
    <SocketContext.Provider value={socketRef.current}>
      {children}
    </SocketContext.Provider>
  );
};
