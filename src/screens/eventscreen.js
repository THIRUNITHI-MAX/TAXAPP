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
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const SUB_TABS = ['All Events', 'Workshops', 'Meetups', 'Seminars', 'Conferences'];

const REGISTERED_EVENTS = [
  {
    id: 'r1',
    title: 'Finance Leader Summit',
    date: 'July 10, 2026',
    daysLeft: 'Coming up in 5 days',
    themeColor: '#1A365D', // Dark blue
  },
  {
    id: 'r2',
    title: 'International Auditing',
    date: 'July 18, 2026',
    daysLeft: 'Coming up in 13 days',
    themeColor: '#2F855A', // Dark green
  },
  {
    id: 'r3',
    title: 'Taxation Roundtable',
    date: 'August 02, 2026',
    daysLeft: 'Coming up in 28 days',
    themeColor: '#7B341E', // Orange-brown
  },
];

const UPCOMING_EVENTS = [
  {
    id: 'u1',
    month: 'JULY',
    day: '20',
    type: 'WORKSHOP',
    attendees: '150 Attendees',
    title: 'GST Compliance Workshop',
    location: 'TAS Convention Hall',
    time: '10:00 AM - 04:00 PM',
    registered: false,
  },
  {
    id: 'u2',
    month: 'JULY',
    day: '25',
    type: 'MEETUP',
    attendees: '120 Attendees',
    title: 'Tax Professionals Meetup',
    location: 'Texcity Business Center',
    time: '02:00 PM - 06:00 PM',
    registered: true,
  },
  {
    id: 'u3',
    month: 'JULY',
    day: '30',
    type: 'SUMMIT',
    attendees: '300 Attendees',
    title: 'Financial Planning Summit',
    location: 'Coimbatore Trade Center',
    time: '09:00 AM - 05:00 PM',
    registered: false,
  },
  {
    id: 'u4',
    month: 'AUG',
    day: '05',
    type: 'SEMINAR',
    attendees: '180 Attendees',
    title: 'Audit Excellence Seminar',
    location: 'TAS Headquarters',
    time: '10:00 AM - 02:00 PM',
    registered: false,
  },
];

const EventScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('All Events');
  const [searchQuery, setSearchQuery] = useState('');
  const [upcomingEvents, setUpcomingEvents] = useState(UPCOMING_EVENTS);

  const toggleRegister = (id) => {
    setUpcomingEvents(prev => prev.map(evt => {
      if (evt.id === id) {
        return { ...evt, registered: !evt.registered };
      }
      return evt;
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Events</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Main Content ScrollView */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* Horizontal Sub-Tabs Bar */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.subTabsScrollView}
          contentContainerStyle={styles.subTabsContent}
        >
          {SUB_TABS.map((tab) => (
            <TouchableOpacity 
              key={tab} 
              style={[styles.subTabButton, activeTab === tab && styles.activeSubTabButton]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.subTabText, activeTab === tab && styles.activeSubTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Featured Event Card */}
        <View style={styles.featuredCard}>
          <View style={styles.featuredBadge}>
            <Ionicons name="ribbon-outline" size={14} color="#FFFFFF" style={{ marginRight: 4 }} />
            <Text style={styles.featuredBadgeText}>Featured Event</Text>
          </View>
          <Text style={styles.featuredTitle}>TAS Annual Conference 2026</Text>
          
          <View style={styles.featuredDetailsRow}>
            <View style={styles.detailItem}>
              <Ionicons name="calendar-outline" size={14} color="#A0B5D0" />
              <Text style={styles.detailText}>15 July 2026</Text>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="location-outline" size={14} color="#A0B5D0" />
              <Text style={styles.detailText}>Coimbatore</Text>
            </View>
          </View>

          <View style={[styles.detailItem, { marginBottom: 16 }]}>
            <Ionicons name="people-outline" size={14} color="#A0B5D0" />
            <Text style={styles.detailText}>500+ Attendees</Text>
          </View>

          <View style={styles.featuredActionsRow}>
            <TouchableOpacity style={styles.registerBtn}>
              <Text style={styles.registerBtnText}>Register Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Save Event</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section: My Registered Events */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Registered Events</Text>
          <TouchableOpacity style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="arrow-forward" size={14} color="#003580" />
          </TouchableOpacity>
        </View>

        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.registeredHorizontalScrollView}
          contentContainerStyle={styles.registeredHorizontalContent}
        >
          {REGISTERED_EVENTS.map((item) => (
            <View key={item.id} style={styles.registeredCard}>
              <View style={[styles.cardHeaderStrip, { backgroundColor: item.themeColor }]}>
                <MaterialCommunityIcons name="ticket-confirmation-outline" size={24} color="#FFFFFF" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.daysText}>{item.daysLeft}</Text>
                <Text style={styles.registeredCardTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.registeredCardDate}>{item.date}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Section: Upcoming Events */}
        <Text style={styles.sectionTitleVertical}>Upcoming Events</Text>
        
        {upcomingEvents.map((evt) => (
          <View key={evt.id} style={styles.upcomingCard}>
            {/* Date Badge Left */}
            <View style={styles.dateBadge}>
              <Text style={styles.dateMonthText}>{evt.month}</Text>
              <Text style={styles.dateDayText}>{evt.day}</Text>
            </View>
            
            {/* Details Right */}
            <View style={styles.upcomingInfo}>
              <View style={styles.tagRow}>
                <Text style={styles.typeTag}>{evt.type}</Text>
                <Text style={styles.attendeesCount}>• {evt.attendees}</Text>
              </View>
              <Text style={styles.upcomingTitle}>{evt.title}</Text>
              
              <View style={styles.upcomingDetailRow}>
                <Ionicons name="location-outline" size={14} color="#7A8B9E" />
                <Text style={styles.upcomingDetailText}>{evt.location}</Text>
              </View>
              <View style={[styles.upcomingDetailRow, { marginBottom: 12 }]}>
                <Ionicons name="time-outline" size={14} color="#7A8B9E" />
                <Text style={styles.upcomingDetailText}>{evt.time}</Text>
              </View>

              <TouchableOpacity 
                style={[styles.eventActionBtn, evt.registered && styles.eventActionBtnRegistered]}
                onPress={() => toggleRegister(evt.id)}
              >
                {evt.registered ? (
                  <View style={styles.registeredBtnContainer}>
                    <Ionicons name="checkmark" size={16} color="#003580" style={{ marginRight: 4 }} />
                    <Text style={styles.eventActionBtnTextRegistered}>Registered</Text>
                  </View>
                ) : (
                  <Text style={styles.eventActionBtnText}>Register</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        ))}

      </ScrollView>

      {/* Fixed Bottom Navigation Bar (Active Events Design) */}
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
          style={styles.tabItem} 
          onPress={() => navigation.navigate('NotificationsScreen')}
        >
          <Ionicons name="notifications" size={24} color="#003580" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.activeTab}
          onPress={() => navigation.navigate('EventScreen')}
        >
          <Ionicons name="calendar" size={20} color="#74C043" />
          <Text style={styles.activeTabText}>Events</Text>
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
  headerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
  },
  searchBarContainer: {
    flex: 1,
    height: 38,
    backgroundColor: '#F0F2F5',
    borderRadius: 19,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
    paddingHorizontal: 12,
  },
  searchIcon: {
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: '#172B4D',
    fontSize: 14,
  },
  calendarButton: {
    padding: 6,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  subTabsScrollView: {
    marginVertical: 12,
  },
  subTabsContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  subTabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAEFFF',
  },
  activeSubTabButton: {
    backgroundColor: '#003580',
    borderColor: '#003580',
  },
  subTabText: {
    fontSize: 13,
    color: '#5E6C84',
    fontWeight: '600',
  },
  activeSubTabText: {
    color: '#FFFFFF',
  },
  featuredCard: {
    backgroundColor: '#112D4E',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 20,
  },
  featuredBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 12,
  },
  featuredBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  featuredTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  featuredDetailsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 6,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    color: '#D0E1F9',
    fontSize: 12,
    fontWeight: '500',
  },
  featuredActionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  registerBtn: {
    flex: 1,
    height: 38,
    backgroundColor: '#FFFFFF',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerBtnText: {
    color: '#112D4E',
    fontSize: 13,
    fontWeight: 'bold',
  },
  saveBtn: {
    flex: 1,
    height: 38,
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 13,
    color: '#003580',
    fontWeight: 'bold',
  },
  registeredHorizontalScrollView: {
    marginBottom: 20,
  },
  registeredHorizontalContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  registeredCard: {
    width: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAEFFF',
    overflow: 'hidden',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardHeaderStrip: {
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    padding: 10,
  },
  daysText: {
    fontSize: 10,
    color: '#74C043',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  registeredCardTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 2,
  },
  registeredCardDate: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  sectionTitleVertical: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  upcomingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#EAEFFF',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  dateBadge: {
    width: 50,
    height: 60,
    backgroundColor: '#F0F2F5',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  dateMonthText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#7A8B9E',
  },
  dateDayText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#003580',
    marginTop: 2,
  },
  upcomingInfo: {
    flex: 1,
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  typeTag: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#003580',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  attendeesCount: {
    fontSize: 11,
    color: '#7A8B9E',
  },
  upcomingTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 8,
  },
  upcomingDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  upcomingDetailText: {
    fontSize: 12,
    color: '#5E6C84',
  },
  eventActionBtn: {
    backgroundColor: '#003580',
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventActionBtnRegistered: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#003580',
  },
  eventActionBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  registeredBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventActionBtnTextRegistered: {
    color: '#003580',
    fontSize: 13,
    fontWeight: 'bold',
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

export default EventScreen;
