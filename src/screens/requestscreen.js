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
  ImageBackground,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const INITIAL_REQUESTS = [
  {
    id: '1',
    name: 'Rajesh',
    role: 'Senior Accountant',
    company: 'Texcity Financial Services',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    mutual: 10,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Tax Consultant',
    company: 'ABC Associates',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    mutual: 5,
  },
  {
    id: '3',
    name: 'Arun Kumar',
    role: 'Financial Advisor',
    company: 'Fintech Solutions',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    mutual: 7,
  },
  {
    id: '4',
    name: 'Karthik Raj',
    role: 'GST Specialist',
    company: 'Raj & Co.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    mutual: 3,
  },
];

const RequestScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  // Load bottom navigation bar image (selected is Connect)
  const navSource = require('../../assets/connect nav.png');
  const { width: navW, height: navH } = Image.resolveAssetSource(navSource);
  
  // Calculate dynamic dimensions based on screen width
  const screenWidth = Dimensions.get('window').width;
  const navHeight = navH * (screenWidth / navW);

  // Filter requests based on search query
  const filteredRequests = requests.filter(req =>
    req.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    req.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAccept = (id) => {
    setRequests(prev => prev.filter(req => req.id !== id));
  };

  const handleIgnore = (id) => {
    setRequests(prev => prev.filter(req => req.id !== id));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Connect')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Connection Requests</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Main Content ScrollView */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        {/* Search Bar Container */}
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="#7A8B9E" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search requests..."
            placeholderTextColor="#7A8B9E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* List Title Header */}
        <View style={styles.listHeaderContainer}>
          <Text style={styles.listTitle}>{requests.length} Pending Requests</Text>
          {requests.length > 0 && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
        </View>

        {/* Requests List */}
        {filteredRequests.map((item) => (
          <View key={item.id} style={styles.requestCard}>
            <View style={styles.profileRow}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={styles.infoContainer}>
                <Text style={styles.nameText}>{item.name}</Text>
                <Text style={styles.roleText}>{item.role}</Text>
                <Text style={styles.companyText}>{item.company}</Text>
                <View style={styles.mutualContainer}>
                  <Ionicons name="people" size={14} color="#7A8B9E" />
                  <Text style={styles.mutualText}>{item.mutual} mutual connections</Text>
                </View>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionRow}>
              <TouchableOpacity 
                style={styles.acceptButton} 
                onPress={() => handleAccept(item.id)}
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.ignoreButton} 
                onPress={() => handleIgnore(item.id)}
              >
                <Text style={styles.ignoreButtonText}>Ignore</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredRequests.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color="#7A8B9E" style={{ marginBottom: 12 }} />
            <Text style={styles.emptyText}>No pending requests found</Text>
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
    gap: 8,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003580',
  },
  newBadge: {
    backgroundColor: '#74C043',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  newBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  requestCard: {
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
  mutualContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  mutualText: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  acceptButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#003580',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  acceptButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  ignoreButton: {
    flex: 1,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D8E0',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ignoreButtonText: {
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

export default RequestScreen;
