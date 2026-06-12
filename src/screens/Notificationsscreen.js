import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const INITIAL_NOTIFICATIONS = [
  {
    id: '1',
    title: 'New Connection Request',
    description: 'Rajesh Subramanian sent you a connection request.',
    time: '2h ago',
    type: 'connection',
    unread: true,
  },
  {
    id: '2',
    title: 'GST Workshop Registration',
    description: 'Your registration for the GST Compliance Workshop is confirmed.',
    time: '5h ago',
    type: 'event',
    unread: false,
  },
  {
    id: '3',
    title: 'New Message from Sarah',
    description: 'Hey David, did you review the latest tax guidelines update?',
    time: '1d ago',
    type: 'message',
    unread: true,
  },
  {
    id: '4',
    title: 'Financial Planning Group',
    description: 'Priya Sharma shared a new resource in the group.',
    time: '2d ago',
    type: 'group',
    unread: false,
  },
];

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Toggle read/unread state
  const markAsRead = (id) => {
    setNotifications(prev => prev.map(notif => {
      if (notif.id === id) {
        return { ...notif, unread: false };
      }
      return notif;
    }));
  };

  // Filter based on search query
  const filteredNotifications = notifications.filter(notif =>
    notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    notif.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Helper to render type-specific icons
  const renderIcon = (type) => {
    switch(type) {
      case 'connection':
        return <MaterialCommunityIcons name="account-plus-outline" size={22} color="#003580" />;
      case 'event':
        return <Ionicons name="calendar-outline" size={22} color="#74C043" />;
      case 'message':
        return <Ionicons name="chatbubble-ellipses-outline" size={22} color="#FF8C00" />;
      default:
        return <MaterialCommunityIcons name="account-group-outline" size={22} color="#9050E9" />;
    }
  };

  // Helper to render background color for icons
  const renderIconBg = (type) => {
    switch(type) {
      case 'connection':
        return '#EAEFFF';
      case 'event':
        return '#F0F9EB';
      case 'message':
        return '#FFF4E5';
      default:
        return '#F3E8FF';
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity 
          onPress={() => setNotifications(prev => prev.map(n => ({ ...n, unread: false })))}
        >
          <Text style={styles.markAllText}>Read All</Text>
        </TouchableOpacity>
      </View>

      {/* Search Input Box */}
      <View style={styles.searchBarContainer}>
        <Ionicons name="search" size={20} color="#7A8B9E" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notifications..."
          placeholderTextColor="#7A8B9E"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Main Content Scroll Container */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Notifications list */}
        {filteredNotifications.map((item) => (
          <TouchableOpacity 
            key={item.id} 
            style={[styles.notifCard, item.unread && styles.unreadCard]}
            onPress={() => markAsRead(item.id)}
            activeOpacity={0.8}
          >
            <View style={[styles.iconContainer, { backgroundColor: renderIconBg(item.type) }]}>
              {renderIcon(item.type)}
            </View>

            <View style={styles.notifInfo}>
              <View style={styles.titleRow}>
                <Text style={[styles.notifTitle, item.unread && styles.unreadText]}>{item.title}</Text>
                <Text style={styles.notifTime}>{item.time}</Text>
              </View>
              <Text style={styles.notifDesc}>{item.description}</Text>
            </View>

            {item.unread && <View style={styles.unreadDot} />}
          </TouchableOpacity>
        ))}

        {filteredNotifications.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={48} color="#7A8B9E" style={{ marginBottom: 12 }} />
            <Text style={styles.emptyText}>No notifications found</Text>
          </View>
        )}

      </ScrollView>

      {/* Fixed Bottom Navigation Bar (Active Alerts/Notifications Design) */}
      <View style={styles.bottomNavContainer}>
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('Home')}
        >
          <Ionicons name="home" size={24} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('Connect')}
        >
          <MaterialCommunityIcons name="account-group" size={26} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('DirectoryScreen')}
        >
          <Ionicons name="book" size={24} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.activeTab}
          onPress={() => navigation.navigate('NotificationsScreen')}
        >
          <Ionicons name="notifications" size={20} color="#74C043" />
          <Text style={styles.activeTabText}>Alerts</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('EventScreen')}
        >
          <Ionicons name="calendar" size={24} color="#003580" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9FAFC',
  },
  header: {
    height: 56,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEFFF',
  },
  backButton: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003580',
    marginLeft: 8,
  },
  markAllText: {
    fontSize: 13,
    color: '#003580',
    fontWeight: 'bold',
    paddingRight: 6,
  },
  searchBarContainer: {
    height: 44,
    backgroundColor: '#F0F2F5',
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#172B4D',
    fontSize: 14,
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 32,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFFF',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 2,
  },
  unreadCard: {
    backgroundColor: '#F7FAFF',
    borderColor: '#D2E3FC',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  notifInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5E6C84',
    flex: 1,
    paddingRight: 8,
  },
  unreadText: {
    color: '#003580',
    fontWeight: 'bold',
  },
  notifTime: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  notifDesc: {
    fontSize: 13,
    color: '#172B4D',
    lineHeight: 18,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0052CC',
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 14,
    color: '#7A8B9E',
    fontWeight: '600',
  },
  bottomNavContainer: {
    height: 60,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EAEFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  tabItem: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    height: '100%',
  },
  activeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9EB', // Light green background matching screenshot format
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  activeTabText: {
    color: '#74C043',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default NotificationsScreen;
