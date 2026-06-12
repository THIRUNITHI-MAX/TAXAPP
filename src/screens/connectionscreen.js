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
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const INITIAL_CONNECTIONS = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'CPA • Tax Expert',
    company: 'Jenkins & Partners',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Senior Auditor',
    company: 'Texcity Audit Group',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
  },
  {
    id: '3',
    name: 'David Miller',
    role: 'Tax Strategist',
    company: 'Miller Tax Associates',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  {
    id: '4',
    name: 'Kavin Prasad',
    role: 'Corporate Consultant',
    company: 'Prasad Consultancy',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
  },
];

const ConnectionScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [connections, setConnections] = useState(INITIAL_CONNECTIONS);

  // Filter connections based on search query
  const filteredConnections = connections.filter(conn =>
    conn.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conn.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conn.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRemove = (id, name) => {
    Alert.alert(
      'Remove Connection',
      `Are you sure you want to remove ${name} from your connections?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setConnections(prev => prev.filter(conn => conn.id !== id));
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header (Matching RequestScreen layout exactly) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Connect')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Connections</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Main Content ScrollView */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar Container (Matching RequestScreen exactly) */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="#7A8B9E" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search connections..."
            placeholderTextColor="#7A8B9E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* List Title Header */}
        <View style={styles.listHeaderContainer}>
          <Text style={styles.listTitle}>{filteredConnections.length} Connections</Text>
        </View>

        {/* Connections List */}
        {filteredConnections.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.profileRow}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.infoContainer}>
                <Text style={styles.nameText}>{item.name}</Text>
                <Text style={styles.roleText}>{item.role}</Text>
                <Text style={styles.companyText}>{item.company}</Text>
              </View>
            </View>
            
            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.messageButton}>
                <Text style={styles.messageButtonText}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.removeButton}
                onPress={() => handleRemove(item.id, item.name)}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredConnections.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color="#7A8B9E" style={{ marginBottom: 12 }} />
            <Text style={styles.emptyText}>No connections found</Text>
          </View>
        )}
      </ScrollView>

      {/* Fixed Bottom Navigation Bar (Active Connect Design) */}
      <View style={styles.bottomNavContainer}>
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('Home')}
        >
          <Ionicons name="home" size={24} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.activeTab}
          onPress={() => navigation.navigate('Connect')}
        >
          <MaterialCommunityIcons name="account-group" size={22} color="#74C043" />
          <Text style={styles.activeTabText}>Connect</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('DirectoryScreen')}
        >
          <Ionicons name="book" size={24} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tabItem} 
          onPress={() => navigation.navigate('NotificationsScreen')}
        >
          <Ionicons name="notifications" size={24} color="#003580" />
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
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  searchBarContainer: {
    height: 44,
    backgroundColor: '#F0F2F5',
    borderRadius: 22,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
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
  listHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#EAEFFF',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    marginRight: 12,
    marginTop: 2,
  },
  infoContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 2,
  },
  roleText: {
    fontSize: 13,
    color: '#172B4D',
    fontWeight: '500',
    marginBottom: 1,
  },
  companyText: {
    fontSize: 12,
    color: '#7A8B9E',
    marginBottom: 4,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  messageButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#003580',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  removeButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D8E0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#5E6C84',
    fontSize: 14,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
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
    backgroundColor: '#F0F9EB',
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

export default ConnectionScreen;
