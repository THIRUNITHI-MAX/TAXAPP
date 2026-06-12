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

const EXACT_GROUPS = [
  {
    id: '1',
    name: 'Tax Professionals Network',
    description: 'Global strategy and compliance experts',
    members: '450 members',
    avatar: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=150',
    joined: true,
  },
  {
    id: '2',
    name: 'Chartered Accountants Forum',
    description: 'Professional standards and updates',
    members: '1.2k members',
    avatar: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=150',
    joined: true,
  },
  {
    id: '3',
    name: 'GST Compliance Circle',
    description: 'Filing and advisory regulations',
    members: '750 members',
    avatar: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=150',
    joined: true,
  },
  {
    id: '4',
    name: 'Business Advisory Community',
    description: 'Growth strategies for mid-sized firms',
    members: '310 members',
    avatar: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=150',
    joined: true,
  },
  {
    id: '5',
    name: 'Financial Planning Experts',
    description: 'Wealth management and asset allocation',
    members: '90 members',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    joined: true,
  },
  {
    id: '6',
    name: 'Audit & Assurance Professionals',
    description: 'Regulatory reporting and risk management',
    members: '340 members',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    joined: true,
  },
  {
    id: '7',
    name: 'Corporate Compliance Network',
    description: 'Legal frameworks and board governance',
    members: '150 members',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    joined: true,
  },
  {
    id: '8',
    name: 'Digital Management Group',
    description: 'Collaborations dynamics on technology',
    members: '50 members',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    joined: true,
  },
  {
    id: '9',
    name: 'Market Finance Community',
    description: 'NY banking and early stage strategy',
    members: '110 members',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
    joined: true,
  },
  {
    id: '10',
    name: 'Investment & Wealth Advisors',
    description: 'Capital markets and portfolio theory',
    members: '620 members',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    joined: true,
  },
  {
    id: '11',
    name: 'Accounting Technology Hub',
    description: 'ERP tools and automation tools',
    members: '1.2k members',
    avatar: 'https://images.unsplash.com/photo-1556761175-b813f57a32f6?w=150',
    joined: true,
  },
  {
    id: '12',
    name: 'TAS Official Community',
    description: 'Certified network announcements',
    members: '980 members',
    avatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150',
    joined: true,
  },
];

const GroupScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [groups, setGroups] = useState(EXACT_GROUPS);

  // Load bottom navigation bar image (selected is Connect)
  const navSource = require('../../assets/connect nav.png');
  const { width: navW, height: navH } = Image.resolveAssetSource(navSource);
  
  // Calculate dynamic dimensions based on screen width
  const screenWidth = Dimensions.get('window').width;
  const navHeight = navH * (screenWidth / navW);

  // Filter groups based on search query
  const filteredGroups = groups.filter(group =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    group.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleJoin = (id) => {
    setGroups(prev => prev.map(group => {
      if (group.id === id) {
        return { ...group, joined: !group.joined };
      }
      return group;
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Connect')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Groups</Text>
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
            placeholder="Search groups..."
            placeholderTextColor="#7A8B9E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Sub-header with Stats and Manage button */}
        <View style={styles.listHeaderContainer}>
          <View style={styles.listHeaderLeft}>
            <Text style={styles.listTitle}>12 Groups Joined</Text>
            <View style={styles.activeBadge}>
              <Text style={styles.activeBadgeText}>ACTIVE</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={styles.manageText}>Manage</Text>
          </TouchableOpacity>
        </View>

        {/* Groups List */}
        {filteredGroups.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <View style={styles.infoContainer}>
              <Text style={styles.nameText}>{item.name}</Text>
              <Text style={styles.descriptionText}>{item.description}</Text>
              <Text style={styles.membersText}>{item.members}</Text>
            </View>
            <TouchableOpacity 
              style={[styles.joinedButton, !item.joined && styles.joinButton]}
              onPress={() => toggleJoin(item.id)}
            >
              <Text style={[styles.joinedButtonText, !item.joined && styles.joinButtonText]}>
                {item.joined ? 'Joined' : 'Join'}
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        {filteredGroups.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color="#7A8B9E" style={{ marginBottom: 12 }} />
            <Text style={styles.emptyText}>No groups found</Text>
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
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  listHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
  },
  activeBadge: {
    backgroundColor: '#74C043',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  activeBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  manageText: {
    color: '#003580',
    fontSize: 14,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    marginBottom: 12,
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFFF',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
    backgroundColor: '#EAEFFF',
  },
  infoContainer: {
    flex: 1,
    marginRight: 8,
  },
  nameText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 2,
  },
  descriptionText: {
    fontSize: 12,
    color: '#5E6C84',
    marginBottom: 2,
  },
  membersText: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  joinedButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#003580',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    minWidth: 80,
    alignItems: 'center',
  },
  joinButton: {
    backgroundColor: '#003580',
    borderColor: '#003580',
  },
  joinedButtonText: {
    color: '#003580',
    fontSize: 12,
    fontWeight: 'bold',
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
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

export default GroupScreen;
