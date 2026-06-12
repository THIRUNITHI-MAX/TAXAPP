import React from 'react';
import {
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  StatusBar,
  TouchableOpacity,
  View,
  ImageBackground,
  Text,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const ConnectScreen = () => {
  const navigation = useNavigation();

  // Load screen content image
  const source = require('../../assets/connect.png');
  const { width: imgWidth, height: imgHeight } = Image.resolveAssetSource(source);
  
  // Load bottom navigation bar image
  const navSource = require('../../assets/connect nav.png');
  const { width: navW, height: navH } = Image.resolveAssetSource(navSource);
  
  // Calculate dynamic dimensions based on screen width
  const screenWidth = Dimensions.get('window').width;
  const scaleFactor = screenWidth / imgWidth;
  const imageHeight = imgHeight * scaleFactor;
  const navHeight = navH * (screenWidth / navW);
  
  // Height of the baked-in mockup header & sub-tabs to crop
  const headerCropHeight = 210 * scaleFactor;

  const seeAllTop = (235 * scaleFactor) - headerCropHeight;
  const seeAllWidth = 75 * scaleFactor;
  const seeAllHeight = 30 * scaleFactor;
  const seeAllRight = 20 * scaleFactor;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header (Matching RequestScreen exactly) */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#003580" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Connect</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Scrollable Main Content */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Sub-Tabs Navigation Box (Connections, Requests, Groups) */}
        <View style={styles.subTabsBox}>
          <TouchableOpacity 
            style={styles.subBoxTab} 
            onPress={() => navigation.navigate('ConnectionScreen')}
          >
            <MaterialCommunityIcons name="account-multiple-outline" size={20} color="#003580" />
            <Text style={styles.subBoxTabText}>Connections</Text>
          </TouchableOpacity>
          <View style={styles.subBoxTabDivider} />
          
          <TouchableOpacity 
            style={styles.subBoxTab} 
            onPress={() => navigation.navigate('RequestScreen')}
          >
            <Ionicons name="people-outline" size={20} color="#003580" />
            <Text style={styles.subBoxTabText}>Requests</Text>
          </TouchableOpacity>
          <View style={styles.subBoxTabDivider} />
          
          <TouchableOpacity 
            style={styles.subBoxTab} 
            onPress={() => navigation.navigate('GroupScreen')}
          >
            <MaterialCommunityIcons name="account-group-outline" size={20} color="#003580" />
            <Text style={styles.subBoxTabText}>Groups</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.imageContainer}>
          {/* Main Mockup Screen Image (cropped at top and bottom) */}
          <View style={{ height: imageHeight - navHeight - headerCropHeight, overflow: 'hidden' }}>
            <Image
              source={source}
              style={{ width: '100%', height: imageHeight, marginTop: -headerCropHeight }}
              resizeMode="cover"
            />
          </View>

          {/* Transparent "See all" Text Overlay next to Connection Requests title */}
          <TouchableOpacity 
            style={[styles.seeAllOverlay, { top: seeAllTop, right: seeAllRight, width: seeAllWidth, height: seeAllHeight }]} 
            onPress={() => navigation.navigate('RequestScreen')}
          />
        </View>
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
    flexGrow: 1,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
  },
  subTabsBox: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAEFFF',
    paddingVertical: 12,
    alignItems: 'center',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  subBoxTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  subBoxTabText: {
    fontSize: 11,
    color: '#003580',
    fontWeight: 'bold',
  },
  subBoxTabDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#EAEFFF',
  },
  seeAllOverlay: {
    position: 'absolute',
    backgroundColor: 'transparent',
    zIndex: 10,
    elevation: 10,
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

export default ConnectScreen;
