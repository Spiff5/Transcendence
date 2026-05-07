import {useState, useEffect } from "react";
import { getAvatars } from "../../api/avatarsApi";
import { getUserFriends } from "../../api/friendsApi";
import { getChats, sendMessage } from "../../api/chatApi.js";
import { useAuth } from "../../context/AuthContext";
import useWebSocket from "react-use-websocket";
import translateError from "../../context/ErrorTranslation.js";
import { useNotification } from "../Notifications";
import styles from "./Layout.module.css"

function FriendsArea({avatars, setSelectedFriend})
{
	const [friends, setFriends] = useState([]);
	const [friendsLoading, setFriendsLoading] = useState(true);
	const [friendsError, setFriendsError] = useState("");
	const { user } = useAuth();
    const { addNotification } = useNotification();

	useEffect(() =>
	{
		async function fetchFriends()
		{
			try
			{
				if (!user?.id)
				{
					setFriends([]);
					setFriendsLoading(false);
					return;
				}
				setFriendsLoading(true);
				const data = await getUserFriends(user.id);
				setFriends(data);
				if (data.length === 0)
					setFriendsError("Vous n'avez pas encore d'ami·es");
				else
					setFriendsError("");
			}
			catch (error)
			{
				error.then(e =>
				{
					addNotification(translateError(e.message), "error");
				})
				setFriends([]);
				setFriendsError("Vous n'avez pas encore d'ami·es");
			}
			finally
			{
				setFriendsLoading(false);
			}
		}

		fetchFriends();
	}, [user.id]);

	const friendsList = friends.map(friend =>
		(
			<li
				key={friend.id}
				onClick={() => setSelectedFriend(friend)}
				className={styles.friendsListItem}
			>
				<img 
					src={avatars[friend.avatar_id - 1]?.url}
					alt="profile pic"
					className={styles.chatAvatar}
				/>
				<b>{friend.username}</b>
			</li>
		));

	return (
		<div className={styles.friendsArea}>
			<b>Liste d'ami·es</b>
			{friendsLoading ?
				<p>Chargement...</p>
			: friendsError ?
				<p>{friendsError}</p>
			: <ol className={styles.customList}>{friendsList}</ol>
			}
		</div>
	);
}

function Conversation({selectedFriend})
{
	const	[historic, setHistoric] = useState([]);
	const	[needUpdate, setNeedUpdate] = useState(true);
	const	{ user } = useAuth();
    const { addNotification } = useNotification();
	let	messageList;

	useEffect(() =>
	{
		async function getHistoric()
		{
			if (!user?.id)
			{
				setHistoric([]);
				return;
			}
			try
			{
				const data = await getChats(user.id, selectedFriend.id);
				const tmp = data.filter(message => (message.book_id === null));
				if (tmp.length !== historic.length)
					setHistoric(tmp);
			}
			catch (error)
			{
				error.then(e =>
				{
					addNotification(translateError(e.message), "error");
				})
				setHistoric([]);
			}
		}

		getHistoric();

		if (needUpdate)
			setNeedUpdate(false);

	}, [selectedFriend, historic.length, needUpdate, user]);

	if (historic.length !== 0)
	{
		messageList = historic.map(message =>
			(
				<li key={message.id}>
					{message.sender_id === user.id ?
						<div className={styles.meSpeaking}>
							<p className={styles.oneMessage}>{message.message}</p>
						</div>:
						<>
							<p className={styles.oneMessage}>{message.message}</p>
						</>
					}
				<br/>
				</li>
			));
		messageList = messageList.reverse();
	}

	return (
	<>
		<ol className={styles.convHistoric}>{messageList}</ol>
		<SendingArea
			selectedFriend={selectedFriend}
			needUpdate={needUpdate}
			setNeedUpdate={setNeedUpdate}
		/>
	</>);
}

function SendingArea({selectedFriend, needUpdate, setNeedUpdate})
{
	const	[message, setMessage] = useState("");
	const	[isSubmitting, setIsSubmitting] = useState(false);
	const	{ user } = useAuth();
    const { addNotification } = useNotification();
	const	wsURL = "https://localhost:8443/wss";

	const	{ sendJsonMessage, lastJsonMessage } = useWebSocket(wsURL, {
		queryParams: { id: user.id },
		share: true,
	})

	async function handleSubmit(e)
	{
		e.preventDefault();
		if (message.trim() === "")
			return;
		try
		{
			setIsSubmitting(true);
			await sendMessage(user.id, selectedFriend.id, message.trim());
			sendJsonMessage({id: selectedFriend.id, type: "mp"});
			setNeedUpdate(true);
			setMessage("");
		}
		catch (err)
		{
			err.then(error =>
			{
				addNotification(translateError(error.message), "error");
			})
		}
		finally
		{
			setIsSubmitting(false);
		}
	}

	function handleChange(e)
	{
		if (String(e.target.value).length < 255)
			setMessage(e.target.value);
	}

	if (lastJsonMessage && (lastJsonMessage.type === "mp") && (lastJsonMessage.id !== -1))
	{
		if (Number(lastJsonMessage.id) === selectedFriend.id)
			setNeedUpdate(true);
		lastJsonMessage.id = -1;
	}

	return (
		<form
			onSubmit={handleSubmit}
			className={styles.formContainer}
		>
			<textarea
				placeholder={"Votre message à " + selectedFriend.username}
				name="msg"
				value={message}
				onChange={handleChange}
			/>
			<button
				disabled={isSubmitting}
				type="submit"
			>
				Envoyer
			</button>
		</form>
	);
}

function ChatBox({setIsOpen})
{
	const [selectedFriend, setSelectedFriend] = useState();
	const [avatars, setAvatars] = useState([]);
    const { addNotification } = useNotification();

	useEffect(() =>
	{
		async function fetchAvatars()
		{
			try
			{
				const avatars = await getAvatars();
				setAvatars(avatars);
			}
			catch (err)
			{
				err.then(e =>
				{
					addNotification(translateError(e.message), "error");
				})
				setAvatars(null);
			}
		}

		fetchAvatars();
	},[]);

	return (
		<div className={styles.chatPopup}>
			<h1>Chat</h1>
			<div className={styles.chatPopupMain}>
				<FriendsArea 
					avatars={avatars}
					setSelectedFriend={setSelectedFriend}
				/>
				{selectedFriend &&
					<div> 
						<div className={styles.convHeader}>
							<img 
								src={avatars[selectedFriend.avatar_id - 1]?.url}
								alt="profile pic"
								className={styles.chatAvatar}
							/>
							<b>{selectedFriend.username}</b>
						</div>
						<Conversation
							selectedFriend={selectedFriend}
						/>
					</div>
				}
			</div>
			<button 
				onClick={() => setIsOpen(false)}
			>
				Fermer
			</button>
		</div>
	);
}

function ChatButton({setIsOpen})
{
	return (
		<button
			className={styles.chatButton}
			onClick={() => setIsOpen(true)}
		>
			Chat
		</button>
	);
}

function Chat()
{
	const [isOpen, setIsOpen] = useState(false);
	const { user } = useAuth();

	if (!user)
		return;

	return (
	<>
		{!isOpen && <ChatButton setIsOpen={setIsOpen}/>}
		{isOpen && <ChatBox setIsOpen={setIsOpen}/>}
	</>);
}

export default Chat;
