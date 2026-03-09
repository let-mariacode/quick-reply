import React, { useState, useEffect } from 'react';
import { UserPlus, Users, Search } from 'lucide-react';
import { friendService } from '../services/friendService';
import FriendCard from '../components/FriendCard';

const Friends = () => {
  const [activeTab, setActiveTab] = useState('my_friends');
  const [friends, setFriends] = useState([]);
  const [searchUsername, setSearchUsername] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchFriends = async () => {
    try {
      setLoading(true);
      const data = await friendService.getFriends();
      setFriends(data);
    } catch (err) {
      console.error("Failed to fetch friends", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFriends();
  }, []);

  const handleAddFriend = async () => {
    if (!searchUsername.trim()) return;
    try {
      await friendService.addFriend(searchUsername);
      setSearchUsername("");
      setActiveTab('my_friends');
      fetchFriends();
      alert("Friend added successfully!");
    } catch (err) {
      alert(err.response?.data?.detail || "User not found");
    }
  };

  const handleRemoveFriend = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await friendService.removeFriend(id);
      setFriends(friends.filter(f => f.id !== id));
    } catch (err) {
      alert("Error removing friend");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2] py-16 px-6">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-serif font-medium text-[#1e1e2d] mb-2">Community</h1>
          <p className="text-[#8e8e8e] font-serif italic">Track progress and compare stats with your friends</p>
        </div>

        <div className="bg-white border border-slate-100 shadow-sm overflow-hidden">
          {/* Custom Tabs */}
          <div className="flex border-b border-slate-50 px-4">
            <TabButton
              icon={<Users size={16}/>}
              label={`My Friends (${friends.length})`}
              active={activeTab === 'my_friends'}
              onClick={() => setActiveTab('my_friends')}
            />
            <TabButton
              icon={<UserPlus size={16}/>}
              label="Find New Friends"
              active={activeTab === 'add_friends'}
              onClick={() => setActiveTab('add_friends')}
            />
          </div>

          <div className="p-10 min-h-[500px]">
            {activeTab === 'my_friends' ? (
              loading ? (
                <div className="flex justify-center py-20 font-serif italic text-slate-300 animate-pulse">
                  Searching for your allies...
                </div>
              ) : friends.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                  {friends.map(f => (
                    <FriendCard key={f.id} friend={f} onRemove={handleRemoveFriend} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <p className="text-[#8e8e8e] font-serif italic mb-4">Your friend list is empty.</p>
                  <button
                    onClick={() => setActiveTab('add_friends')}
                    className="text-[#1e1e2d] text-[10px] font-black uppercase tracking-widest border-b border-[#1e1e2d] pb-1"
                  >
                    Discover People
                  </button>
                </div>
              )
            ) : (
              <div className="max-w-md mx-auto py-12 flex flex-col items-center">
                <div className="w-20 h-20 bg-[#f7f5f2] rounded-full flex items-center justify-center mb-6 text-slate-300">
                  <Search size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold text-[#1e1e2d] mb-2">Search Users</h3>
                <p className="text-[#8e8e8e] text-sm text-center mb-8 font-light">Enter the exact username to send a friend request</p>

                <div className="flex w-full gap-2">
                  <input
                    type="text"
                    value={searchUsername}
                    onChange={(e) => setSearchUsername(e.target.value)}
                    placeholder="Username..."
                    className="flex-1 px-4 py-3 bg-[#fdfcf9] border border-slate-100 outline-none focus:border-slate-300 transition-all text-sm"
                  />
                  <button
                    onClick={handleAddFriend}
                    className="bg-[#1e1e2d] text-white px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-black transition-all"
                  >
                    Invite
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const TabButton = ({ label, active, onClick, icon }) => (
  <button
    onClick={onClick}
    className={`px-8 py-6 text-[10px] font-black uppercase tracking-[0.15em] transition-all relative flex items-center gap-2 ${
      active ? 'text-[#1e1e2d]' : 'text-slate-400 hover:text-slate-600'
    }`}
  >
    {icon} {label}
    {active && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1e1e2d]" />}
  </button>
);

export default Friends;