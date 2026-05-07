import { createContext, useContext, useState } from "react";
import styles from "./Components.module.css"

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([]);

    function addNotification(message, type = "success") {
        const id = Date.now();

        setNotifications(prev => [
            ...prev,
            { id, message, type }
        ]);

        setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
        }, 3000);
    }

    return (
        <NotificationContext.Provider value={{ addNotification }}>
            {children}

            <div className={styles.notifContainer}>
                {notifications.map(n => 
					{
						if (n.type === "success")
						{
							return (
								<div key={n.id} className={styles.notifSuccess}>
									{n.message}
								</div>);
						}
						else if (n.type === "error")
						{
							return (
								<div key={n.id} className={styles.notifError}>
									{n.message}
								</div>);
						}
						else
						{
							return (
								<div key={n.id} className={styles.notifInfo}>
									{n.message}
								</div>);
						}
					}
                )}
            </div>
        </NotificationContext.Provider>
    );
}

export const useNotification = () => useContext(NotificationContext);
