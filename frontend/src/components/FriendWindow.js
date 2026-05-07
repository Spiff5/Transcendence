import {useNavigate} from "react-router-dom"
import {useState, useEffect} from "react"
import { getUserFriends, addFriend, getFriendRequests, acceptFriendRequest, removeFriend } from "../api/friendsApi";
import { searchUsers } from "../api/searchApi";
import { useNotification } from "../components/Notifications";
import useWebSocket from "react-use-websocket";
import { useAuth } from "../context/AuthContext";
import translateError from "../context/ErrorTranslation.js";
import styles from "./Components.module.css"

function FriendSearch({Curuser, setFriends})
{
	const [friendSearch, setFriendSearch] = useState("");
	const [searchResults, setSearchResults] = useState([]);
	const [searchLoading, setSearchLoading] = useState(false);
	const [searchError, setSearchError] = useState("");
    const { addNotification } = useNotification();

	const	wsURL = "https://localhost:8443/wss";

	const	{ sendJsonMessage } = useWebSocket(wsURL, {
		queryParams: { id: Curuser.id },
		share: true,
	})

	async function handleAddFriend(friendId) {
		try {
		  await addFriend(Curuser.id, friendId);
          addNotification("Demande d'ami envoyée", "success");
		  setSearchResults([]);
		  setFriendSearch("");
		  sendJsonMessage({id: friendId, type: "notif"});

		  const updatedFriends = await getUserFriends(Curuser.id);
		  setFriends(updatedFriends);
		} catch (error) {
			error.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
		}
	}

	async function handleSearch() {
		try {
		  if (!friendSearch.trim()) {
			setSearchResults([]);
			setSearchError("");
			return;
		  }

		  setSearchLoading(true);
		  setSearchError("");

		  const data = await searchUsers(friendSearch);

		  const filteredData = data.filter(
			(result) => result.id !== Curuser.id
		  );

		  setSearchResults(filteredData);
		} catch (error) {
        error.then(e =>
        {
          addNotification(translateError(e.message), "error");
        })
		    setSearchResults([]);
		    setSearchError("Impossible de rechercher cet utilisateur");
		} finally {
		  setSearchLoading(false);
		}
	}

	return (
	<>
		<div className={styles.friendsSearch}>
		  <input
			type="text"
			placeholder="Rechercher des amis"
			className={styles.friendsSearchInput}
			value={friendSearch}
			onChange={(e) => setFriendSearch(e.target.value)}
		  />

		  <button className={styles.searchBtn} onClick={handleSearch}>
			Rechercher
		  </button>
		</div>

		<div className={styles.friendsSearchResults}>
		  {searchLoading ? (
			<p>Recherche...</p>
		  ) : searchError ? (
			<p>{searchError}</p>
		  ) : searchResults.length > 0 ? (
			searchResults.map((result) => (
			  <div key={result.id} className={styles.friendRow}>
				<span><b>{result.username}</b></span>
				<button
				  className={styles.addFriendBtn}
				  onClick={() => handleAddFriend(result.id)}
				>
				  Ajouter
				</button>
			  </div>
			))
		  ) : null}
		</div>
	</>);
}

function FriendRequest({Curuser, setFriends})
{
	const [friendRequests, setFriendRequests] = useState([]);
	const [requestsLoading, setRequestsLoading] = useState(true);
    const { addNotification } = useNotification();
	const { setNotif } = useAuth();

	useEffect(() => {
		async function fetchFriendRequests() {
		  try {
			if (!Curuser?.id) {
			  setFriendRequests([]);
			  setRequestsLoading(false);
			  return;
			}

			setRequestsLoading(true);

			const data = await getFriendRequests(Curuser.id);
			setFriendRequests(data);
		  } catch (error) {
				error.then(e =>
				{
					addNotification(translateError(e.message), "error");
				})
				setFriendRequests([]);
		  } finally {
			setRequestsLoading(false);
		  }
		}
		
		fetchFriendRequests();
	}, [Curuser]);

	async function handleAcceptFriendRequest(senderId) {
		try {
		  await acceptFriendRequest(senderId, Curuser.id);
          addNotification("Demande d'ami acceptée", "success");

		  const updatedFriends = await getUserFriends(Curuser.id);
		  setFriends(updatedFriends);

		  const updatedRequests = await getFriendRequests(Curuser.id);
		  setFriendRequests(updatedRequests);
			setNotif(true);
		} catch (error) {
			error.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
		}
	}

	return (
		<div className={styles.friendRequestsSection}>
		  <h4>Demandes reçues</h4>

		  {requestsLoading ? (
			<p>Chargement des demandes...</p>
		  ) : friendRequests.length === 0 ? (
			<p>Aucune demande reçue</p>
		  ) : (
			friendRequests.map((request) => (
			  <div key={request.id} className={styles.friendRow}>
				<span className={styles.friendName}>{request.username}</span>
				<button
				  className={styles.acceptFriendBtn}
				  onClick={() => handleAcceptFriendRequest(request.id)}
				>
				  Accepter
				</button>
			  </div>
			))
		  )}
		</div>
	);
}

function FriendList({Curuser, friends, setFriends})
{
	const navigate = useNavigate();
	const [friendsLoading, setFriendsLoading] = useState(true);
	const [friendsError, setFriendsError] = useState("");
    const { addNotification } = useNotification();

	useEffect(() => {
		async function fetchFriends() {
		  try {
			if (!Curuser?.id) {
			  setFriends([]);
			  setFriendsLoading(false);
			  return;
			}

			setFriendsLoading(true);
			setFriendsError("");

			const data = await getUserFriends(Curuser.id);
			setFriends(data);
		  } catch (error) {
			error.then(e =>
			{
				addNotification(translateError(e.message), "error");
			})
			setFriends([]);
			setFriendsError("Vous n'avez pas encore d'amis");
		  } finally {
			setFriendsLoading(false);
		  }
		}

	fetchFriends();
	}, [Curuser]);

	async function handleRemoveFriend(friendId) {
		try {
		  await removeFriend(Curuser.id, friendId);
          addNotification("Ami retiré avec succès", "success");

		  const updatedFriends = await getUserFriends(Curuser.id);
		  setFriends(updatedFriends);
		} catch (error) {
        error.then(e =>
        {
          addNotification(translateError(e.message), "error");
        })
		}
	}

	return (
	<>
		<h4>Liste d'amis</h4>
		<div className={styles.friendsList}>
		  {friendsLoading ? (
			<p>Chargement...</p>
		  ) : friendsError ? (
			<p>{friendsError}</p>
		  ) : friends.length === 0 ? (
			<p>Aucun ami pour le moment</p>
		  ) : (
			friends.map((friend) => (
			  <div key={friend.id} className={styles.friendRow}>
				<div className={styles.friendLeft}>
				  <span
					className={styles.friendName}
					onClick={() => navigate(`/profile/${friend.id}`)}
				  >
					{friend.username}
				  </span>
				  {friend.is_on_line ?
					  <span
						className={styles.friendStatus.online}
					  >
						  En ligne
					  </span>:
					  <span
						className={styles.friendStatus.offline}
					  >
						  Hors ligne
					  </span>
				  }
				</div>
				<button
				  className="removeFriendBtn"
				  onClick={() => handleRemoveFriend(friend.id)}
				>
				  Retirer
				</button>
			  </div>
			))
		  )}
		</div>
	</>);
}

function FriendWindow({user, Curuser})
{
	const [friends, setFriends] = useState([]);

	if (!Curuser)
		return;

	return (
	<div className={styles.friendsSidebar}>
		<h3 className={styles.friendsTitle}>Liste d'amis</h3>
			<FriendSearch
				Curuser={Curuser}
				setFriends={setFriends}
			/>
			<FriendRequest
				Curuser={Curuser}
				setFriends={setFriends}
			/>
			<FriendList
				Curuser={Curuser}
				friends={friends}
				setFriends={setFriends}
			/>
	</div>);
}

export default FriendWindow;
