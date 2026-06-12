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

const CATEGORIES = ['All Members', 'Tax Consultants', 'Chartered Accountants', 'Auditors', 'Corporate Advisors'];

const FEATURED_PROFESSIONAL = {
  id: 'f1',
  name: 'Sarah Jenkins',
  title: 'CPA & Senior Tax Advisor',
  company: 'Jenkins & Partners Group',
  location: 'Coimbatore, India',
  rating: '4.9',
  reviewsCount: '154',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
  description: 'Specializes in international tax compliance, corporate restructuring, and wealth advisory.',
};

const DIRECTORY_MEMBERS = [
  {
    id: 'm1',
    name: 'Rajesh Subramanian',
    role: 'Senior Accountant',
    company: 'Texcity Financial Services',
    location: 'Coimbatore, India',
    rating: '4.8',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    category: 'Chartered Accountants',
    connected: false,
  },
  {
    id: 'm2',
    name: 'Priya Sharma',
    role: 'Tax Consultant & Advisor',
    company: 'Priya & Co. Associates',
    location: 'Coimbatore, India',
    rating: '4.7',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    category: 'Tax Consultants',
    connected: true,
  },
  {
    id: 'm3',
    name: 'Arun Kumar',
    role: 'Senior Auditor',
    company: 'Fintech Solutions Group',
    location: 'Coimbatore, India',
    rating: '4.6',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    category: 'Auditors',
    connected: false,
  },
  {
    id: 'm4',
    name: 'Karthik Raj',
    role: 'GST Specialist',
    company: 'Raj & Co. Consultants',
    location: 'Coimbatore, India',
    rating: '4.9',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    category: 'Corporate Advisors',
    connected: false,
  },
];

const DirectoryScreen = () => {
  const navigation = useNavigation();
  const [activeCategory, setActiveCategory] = useState('All Members');
  const [members, setMembers] = useState(DIRECTORY_MEMBERS);

  const toggleConnect = (id) => {
    setMembers(prev => prev.map(member => {
      if (member.id === id) {
        return { ...member, connected: !member.connected };
      }
      return member;
    }));
  };

  // Filter based on category
  const filteredMembers = members.filter(member => {
    return activeCategory === 'All Members' || member.category === activeCategory;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Directory</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Main Content Scroll Container */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Horizontal Category Tab Bar */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScrollView}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catButton, activeCategory === cat && styles.activeCatButton]}
              onPress={() => setActiveCategory(cat)}
            >
              <Text style={[styles.catText, activeCategory === cat && styles.activeCatText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Professional UI Box (Banner Card) */}
        <Text style={styles.sectionTitle}>Featured Expert</Text>
        <View style={styles.featuredCard}>
          <View style={styles.featuredHeaderRow}>
            <Image source={{ uri: FEATURED_PROFESSIONAL.avatar }} style={styles.featuredAvatar} />
            <View style={styles.featuredInfo}>
              <Text style={styles.featuredName}>{FEATURED_PROFESSIONAL.name}</Text>
              <Text style={styles.featuredTitleText}>{FEATURED_PROFESSIONAL.title}</Text>
              <Text style={styles.featuredCompany}>{FEATURED_PROFESSIONAL.company}</Text>
              <View style={styles.ratingRow}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.ratingText}>
                  {FEATURED_PROFESSIONAL.rating} ({FEATURED_PROFESSIONAL.reviewsCount} reviews)
                </Text>
              </View>
            </View>
          </View>
          <Text style={styles.featuredDescription}>{FEATURED_PROFESSIONAL.description}</Text>
          <View style={styles.featuredActions}>
            <View style={styles.viewProfileBtn}>
              <Text style={styles.viewProfileBtnText}>View Profile</Text>
            </View>
            <TouchableOpacity style={styles.connectBtnFeatured}>
              <Text style={styles.connectBtnFeaturedText}>Connect</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Members Section Title */}
        <Text style={styles.sectionTitle}>All Members</Text>

        {/* Directory Members List */}
        {filteredMembers.map((item) => (
          <View key={item.id} style={styles.memberCard}>
            <Image source={{ uri: item.avatar }} style={styles.memberAvatar} />
            <View style={styles.memberInfo}>
              <Text style={styles.memberName}>{item.name}</Text>
              <Text style={styles.memberRole}>{item.role}</Text>
              <Text style={styles.memberCompany}>{item.company}</Text>
              <View style={styles.memberMetaRow}>
                <Ionicons name="location-outline" size={13} color="#7A8B9E" />
                <Text style={styles.memberMetaText}>{item.location}</Text>
                <View style={styles.memberMetaDivider} />
                <Ionicons name="star" size={13} color="#FFD700" />
                <Text style={styles.memberMetaText}>{item.rating}</Text>
              </View>
            </View>
            
            <TouchableOpacity 
              style={[styles.connectBtn, item.connected && styles.connectedBtn]}
              onPress={() => toggleConnect(item.id)}
            >
              {item.connected ? (
                <Ionicons name="checkmark" size={16} color="#003580" />
              ) : (
                <Text style={styles.connectBtnText}>Connect</Text>
              )}
            </TouchableOpacity>
          </View>
        ))}

        {filteredMembers.length === 0 && (
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color="#7A8B9E" style={{ marginBottom: 12 }} />
            <Text style={styles.emptyText}>No professionals found</Text>
          </View>
        )}

      </ScrollView>

      {/* Fixed Bottom Navigation Bar (Active Directory Design) */}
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
          style={styles.activeDirectoryTab}
          onPress={() => navigation.navigate('DirectoryScreen')}
        >
          <Ionicons name="book" size={20} color="#74C043" />
          <Text style={styles.activeDirectoryText}>Directory</Text>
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
    paddingBottom: 32,
  },
  categoriesScrollView: {
    marginVertical: 14,
  },
  categoriesContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  catButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEFFF',
  },
  activeCatButton: {
    backgroundColor: '#003580',
    borderColor: '#003580',
  },
  catText: {
    fontSize: 13,
    color: '#5E6C84',
    fontWeight: '600',
  },
  activeCatText: {
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  featuredCard: {
    backgroundColor: '#112D4E',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  featuredHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featuredAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 14,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  featuredInfo: {
    flex: 1,
  },
  featuredName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  featuredTitleText: {
    fontSize: 13,
    color: '#D0E1F9',
    fontWeight: '600',
    marginTop: 1,
  },
  featuredCompany: {
    fontSize: 12,
    color: '#A0B5D0',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  ratingText: {
    fontSize: 12,
    color: '#FFD700',
    fontWeight: '600',
  },
  featuredDescription: {
    fontSize: 13,
    color: '#EAEFFF',
    lineHeight: 18,
    marginBottom: 16,
  },
  featuredActions: {
    flexDirection: 'row',
    gap: 12,
  },
  viewProfileBtn: {
    flex: 1,
    height: 38,
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  viewProfileBtnText: {
    color: '#112D4E',
    fontSize: 13,
    fontWeight: 'bold',
  },
  connectBtnFeatured: {
    flex: 1,
    height: 38,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  connectBtnFeaturedText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  memberCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEFFF',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
  },
  memberRole: {
    fontSize: 12,
    color: '#172B4D',
    fontWeight: '600',
    marginTop: 1,
  },
  memberCompany: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  memberMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  memberMetaText: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  memberMetaDivider: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#7A8B9E',
    marginHorizontal: 4,
  },
  connectBtn: {
    backgroundColor: '#EAEFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  connectedBtn: {
    backgroundColor: '#F0F9EB',
    borderWidth: 1,
    borderColor: '#74C043',
  },
  connectBtnText: {
    color: '#003580',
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
  activeDirectoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9EB',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  activeDirectoryText: {
    color: '#74C043',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default DirectoryScreen;
