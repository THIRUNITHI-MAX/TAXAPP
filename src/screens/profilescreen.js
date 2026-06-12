import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Modal,
  TextInput,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const GALLERY_AVATARS = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
  ];

  const GALLERY_COVERS = [
    'https://images.unsplash.com/photo-1557683316-973673baf926?w=500',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500',
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=500',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500',
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500',
  ];

  const [openGallery, setOpenGallery] = useState(null); // 'avatar', 'cover', or null

  // Reactive state for user details
  const [profile, setProfile] = useState({
    name: 'David Miller',
    title: 'Tax Strategist & CPA',
    company: 'Miller Tax Associates',
    location: 'Coimbatore, India',
    avatar: GALLERY_AVATARS[0],
    coverImage: GALLERY_COVERS[0], // Sleek gradient background
    connections: '542',
    groups: '12',
    events: '8',
  });

  const selectAvatar = (url) => {
    setProfile(prev => ({ ...prev, avatar: url }));
    setOpenGallery(null);
    Alert.alert('Success', 'Profile picture updated successfully!');
  };

  const selectCover = (url) => {
    setProfile(prev => ({ ...prev, coverImage: url }));
    setOpenGallery(null);
    Alert.alert('Success', 'Cover background updated successfully!');
  };

  // Modal display control state ('personal', 'privacy', 'notifications', or null)
  const [openSection, setOpenSection] = useState(null);

  // Form states for Personal Info
  const [editName, setEditName] = useState(profile.name);
  const [editTitle, setEditTitle] = useState(profile.title);
  const [editCompany, setEditCompany] = useState(profile.company);
  const [editLocation, setEditLocation] = useState(profile.location);

  // Privacy toggles state
  const [isPrivateProfile, setIsPrivateProfile] = useState(false);
  const [allowDMs, setAllowDMs] = useState(true);
  const [twoFA, setTwoFA] = useState(false);

  // Notification toggles state
  const [pushNotifs, setPushNotifs] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [eventReminders, setEventReminders] = useState(true);

  const savePersonalInfo = () => {
    setProfile(prev => ({
      ...prev,
      name: editName,
      title: editTitle,
      company: editCompany,
      location: editLocation,
    }));
    setOpenSection(null);
    Alert.alert('Success', 'Personal information updated successfully.');
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out from TAS?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => {
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#003580" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.editButton} onPress={() => setOpenSection('personal')}>
          <MaterialCommunityIcons name="account-edit" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Profile Card Header */}
        <View style={styles.profileHeaderCard}>
          <TouchableOpacity activeOpacity={0.9} onPress={() => setOpenGallery('cover')}>
            <Image source={{ uri: profile.coverImage }} style={styles.coverImage} />
            <View style={styles.coverEditBadge}>
              <Ionicons name="camera" size={16} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity activeOpacity={0.9} style={styles.avatarContainer} onPress={() => setOpenGallery('avatar')}>
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
            <View style={styles.avatarEditBadge}>
              <Ionicons name="camera" size={12} color="#FFFFFF" />
            </View>
            <View style={styles.onlineBadge} />
          </TouchableOpacity>

          <View style={styles.userInfoSection}>
            <Text style={styles.userName}>{profile.name}</Text>
            <Text style={styles.userTitle}>{profile.title}</Text>
            <Text style={styles.userCompany}>{profile.company}</Text>
            
            <View style={styles.locationContainer}>
              <Ionicons name="location-outline" size={14} color="#7A8B9E" />
              <Text style={styles.locationText}>{profile.location}</Text>
            </View>
          </View>

          {/* Stats Bar */}
          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{profile.connections}</Text>
              <Text style={styles.statLabel}>Connections</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{profile.groups}</Text>
              <Text style={styles.statLabel}>Groups</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{profile.events}</Text>
              <Text style={styles.statLabel}>Events</Text>
            </View>
          </View>
        </View>

        {/* Settings / Options Menu */}
        <View style={styles.menuContainer}>
          <Text style={styles.menuSectionTitle}>Account Settings</Text>
          
          <TouchableOpacity style={styles.menuItem} onPress={() => setOpenSection('personal')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#EAEFFF' }]}>
              <Ionicons name="person-outline" size={20} color="#003580" />
            </View>
            <Text style={styles.menuItemText}>Personal Information</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0B5D0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => setOpenSection('privacy')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#F0F9EB' }]}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#74C043" />
            </View>
            <Text style={styles.menuItemText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0B5D0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => setOpenSection('notifications')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#FFF4E5' }]}>
              <Ionicons name="notifications-outline" size={20} color="#FF8C00" />
            </View>
            <Text style={styles.menuItemText}>Notification Settings</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0B5D0" />
          </TouchableOpacity>

          <Text style={styles.menuSectionTitle}>Preferences</Text>

          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('DirectoryScreen')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#EBF8FF' }]}>
              <Ionicons name="book-outline" size={20} color="#00A2FF" />
            </View>
            <Text style={styles.menuItemText}>Directory Listing</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0B5D0" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={() => setOpenSection('help')}>
            <View style={[styles.menuIconContainer, { backgroundColor: '#F3E8FF' }]}>
              <Ionicons name="help-circle-outline" size={20} color="#9050E9" />
            </View>
            <Text style={styles.menuItemText}>Help & Support</Text>
            <Ionicons name="chevron-forward" size={18} color="#A0B5D0" />
          </TouchableOpacity>

          {/* Sign Out Button */}
          <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
            <View style={styles.signOutIconContainer}>
              <Ionicons name="log-out-outline" size={20} color="#FF3B30" />
            </View>
            <Text style={styles.signOutText}>Sign Out</Text>
            <Ionicons name="chevron-forward" size={18} color="#FF3B30" style={{ opacity: 0.5 }} />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Interactive Settings Bottom-Sheet Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={openSection !== null}
        onRequestClose={() => setOpenSection(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Header of Modal */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {openSection === 'personal' && 'Edit Personal Info'}
                {openSection === 'privacy' && 'Privacy & Security'}
                {openSection === 'notifications' && 'Notification Settings'}
                {openSection === 'help' && 'Help & Support'}
              </Text>
              <TouchableOpacity onPress={() => setOpenSection(null)}>
                <Ionicons name="close" size={24} color="#5E6C84" />
              </TouchableOpacity>
            </View>

            {/* Modal Content forms */}
            {openSection === 'personal' && (
              <ScrollView style={styles.modalFormScroll}>
                <Text style={styles.inputLabel}>Full Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={editName}
                  onChangeText={setEditName}
                  placeholder="Enter name"
                />

                <Text style={styles.inputLabel}>Professional Title</Text>
                <TextInput
                  style={styles.textInput}
                  value={editTitle}
                  onChangeText={setEditTitle}
                  placeholder="e.g. Tax Strategist & CPA"
                />

                <Text style={styles.inputLabel}>Company Name</Text>
                <TextInput
                  style={styles.textInput}
                  value={editCompany}
                  onChangeText={setEditCompany}
                  placeholder="Company name"
                />

                <Text style={styles.inputLabel}>Location</Text>
                <TextInput
                  style={styles.textInput}
                  value={editLocation}
                  onChangeText={setEditLocation}
                  placeholder="e.g. Coimbatore, India"
                />

                <TouchableOpacity style={styles.saveModalBtn} onPress={savePersonalInfo}>
                  <Text style={styles.saveModalBtnText}>Save Changes</Text>
                </TouchableOpacity>
              </ScrollView>
            )}

            {openSection === 'privacy' && (
              <View style={styles.modalTogglesContainer}>
                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Private Profile</Text>
                    <Text style={styles.toggleDesc}>Hide your profile details from non-connections.</Text>
                  </View>
                  <Switch
                    value={isPrivateProfile}
                    onValueChange={setIsPrivateProfile}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Allow Messages</Text>
                    <Text style={styles.toggleDesc}>Let non-connected professionals message you.</Text>
                  </View>
                  <Switch
                    value={allowDMs}
                    onValueChange={setAllowDMs}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Two-Factor Auth</Text>
                    <Text style={styles.toggleDesc}>Require verification codes to secure account.</Text>
                  </View>
                  <Switch
                    value={twoFA}
                    onValueChange={setTwoFA}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <TouchableOpacity style={styles.saveModalBtn} onPress={() => { setOpenSection(null); Alert.alert('Success', 'Privacy preferences updated.'); }}>
                  <Text style={styles.saveModalBtnText}>Save Preferences</Text>
                </TouchableOpacity>
              </View>
            )}

            {openSection === 'notifications' && (
              <View style={styles.modalTogglesContainer}>
                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Push Notifications</Text>
                    <Text style={styles.toggleDesc}>Receive instant alerts on system updates.</Text>
                  </View>
                  <Switch
                    value={pushNotifs}
                    onValueChange={setPushNotifs}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Email Digests</Text>
                    <Text style={styles.toggleDesc}>Get weekly summaries of connection activities.</Text>
                  </View>
                  <Switch
                    value={emailNotifs}
                    onValueChange={setEmailNotifs}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.toggleRow}>
                  <View style={styles.toggleInfo}>
                    <Text style={styles.toggleTitle}>Event Reminders</Text>
                    <Text style={styles.toggleDesc}>Reminders 24 hours before your registered events start.</Text>
                  </View>
                  <Switch
                    value={eventReminders}
                    onValueChange={setEventReminders}
                    trackColor={{ false: '#D0D8E0', true: '#74C043' }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <TouchableOpacity style={styles.saveModalBtn} onPress={() => { setOpenSection(null); Alert.alert('Success', 'Notifications settings updated.'); }}>
                  <Text style={styles.saveModalBtnText}>Save Preferences</Text>
                </TouchableOpacity>
              </View>
            )}
            {openSection === 'help' && (
              <ScrollView style={styles.modalFormScroll}>
                <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
                
                <View style={styles.faqItem}>
                  <Text style={styles.faqQuestion}>How do I connect with professionals?</Text>
                  <Text style={styles.faqAnswer}>Go to the Directory or Connect tab, browse professionals, and tap 'Connect'.</Text>
                </View>

                <View style={styles.faqItem}>
                  <Text style={styles.faqQuestion}>How do I register for events?</Text>
                  <Text style={styles.faqAnswer}>Navigate to the Events screen, find an upcoming event, and tap 'Register'.</Text>
                </View>

                <Text style={styles.inputLabel}>Submit Feedback / Support Ticket</Text>
                <TextInput
                  style={[styles.textInput, { height: 80, textAlignVertical: 'top', paddingTop: 8 }]}
                  placeholder="Tell us what you need help with..."
                  multiline={true}
                  numberOfLines={4}
                />

                <TouchableOpacity style={styles.saveModalBtn} onPress={() => { setOpenSection(null); Alert.alert('Success', 'Support ticket submitted successfully.'); }}>
                  <Text style={styles.saveModalBtnText}>Submit Ticket</Text>
                </TouchableOpacity>
              </ScrollView>
            )}

          </View>
        </View>
      </Modal>

      {/* Gallery Image Picker Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={openGallery !== null}
        onRequestClose={() => setOpenGallery(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {openGallery === 'avatar' ? 'Select Profile Avatar' : 'Select Cover Background'}
              </Text>
              <TouchableOpacity onPress={() => setOpenGallery(null)}>
                <Ionicons name="close" size={24} color="#5E6C84" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalFormScroll}>
              <Text style={styles.inputLabel}>Choose from Gallery:</Text>
              <View style={styles.galleryGrid}>
                {openGallery === 'avatar' && GALLERY_AVATARS.map((url, idx) => (
                  <TouchableOpacity 
                    key={idx} 
                    style={[styles.galleryThumbnailContainer, profile.avatar === url && styles.selectedThumbnail]}
                    onPress={() => selectAvatar(url)}
                  >
                    <Image source={{ uri: url }} style={styles.galleryAvatarThumbnail} />
                    {profile.avatar === url && (
                      <View style={styles.checkmarkOverlay}>
                        <Ionicons name="checkmark-circle" size={22} color="#74C043" />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}

                {openGallery === 'cover' && GALLERY_COVERS.map((url, idx) => (
                  <TouchableOpacity 
                    key={idx} 
                    style={[styles.galleryThumbnailContainer, profile.coverImage === url && styles.selectedThumbnail]}
                    onPress={() => selectCover(url)}
                  >
                    <Image source={{ uri: url }} style={styles.galleryCoverThumbnail} />
                    {profile.coverImage === url && (
                      <View style={styles.checkmarkOverlay}>
                        <Ionicons name="checkmark-circle" size={22} color="#74C043" />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

          </View>
        </View>
      </Modal>

      {/* Unified Fixed Bottom Navigation Bar */}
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
    backgroundColor: '#F4F5F7',
  },
  header: {
    height: 56,
    backgroundColor: '#003580',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  editButton: {
    padding: 4,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  profileHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    paddingBottom: 20,
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    position: 'relative',
    marginBottom: 16,
  },
  coverImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#003580',
  },
  avatarContainer: {
    alignSelf: 'center',
    marginTop: -55,
    position: 'relative',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    backgroundColor: '#EAEFFF',
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#74C043',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userInfoSection: {
    alignItems: 'center',
    marginTop: 12,
    paddingHorizontal: 20,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 4,
  },
  userTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#172B4D',
    marginBottom: 2,
  },
  userCompany: {
    fontSize: 13,
    color: '#5E6C84',
    marginBottom: 6,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: '#7A8B9E',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 16,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#7A8B9E',
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#EAEFFF',
  },
  menuContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 12,
    marginHorizontal: 16,
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  menuSectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#7A8B9E',
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemText: {
    flex: 1,
    fontSize: 14,
    color: '#172B4D',
    fontWeight: '500',
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F4F5F7',
  },
  signOutIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  signOutText: {
    flex: 1,
    fontSize: 14,
    color: '#FF3B30',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEFFF',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003580',
  },
  modalFormScroll: {
    marginBottom: 10,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#5E6C84',
    marginBottom: 6,
  },
  textInput: {
    height: 44,
    borderWidth: 1,
    borderColor: '#D0D8E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 14,
    color: '#172B4D',
    marginBottom: 16,
  },
  saveModalBtn: {
    height: 48,
    backgroundColor: '#003580',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  saveModalBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  modalTogglesContainer: {
    gap: 16,
    paddingBottom: 20,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  toggleInfo: {
    flex: 1,
    paddingRight: 16,
  },
  toggleTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 2,
  },
  toggleDesc: {
    fontSize: 12,
    color: '#5E6C84',
  },
  faqTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 12,
  },
  faqItem: {
    marginBottom: 14,
    backgroundColor: '#F9FAFC',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EAEFFF',
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 4,
  },
  faqAnswer: {
    fontSize: 12,
    color: '#5E6C84',
    lineHeight: 18,
  },
  coverEditBadge: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 6,
    borderRadius: 16,
  },
  avatarEditBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#003580',
    padding: 5,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    zIndex: 10,
    elevation: 10,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  galleryThumbnailContainer: {
    width: '30%',
    aspectRatio: 1,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: 'transparent',
    marginBottom: 12,
  },
  selectedThumbnail: {
    borderColor: '#74C043',
  },
  galleryAvatarThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  galleryCoverThumbnail: {
    width: '100%',
    height: '100%',
    borderRadius: 6,
  },
  checkmarkOverlay: {
    position: 'absolute',
    top: 4,
    right: 4,
    zIndex: 5,
  },
});

export default ProfileScreen;
