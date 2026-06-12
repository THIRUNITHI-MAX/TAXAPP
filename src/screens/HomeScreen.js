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
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');

  // Load bottom navigation asset and calculate dynamic height
  const navSource = require('../../assets/homenavigation.png');
  const { width: navW, height: navH } = Image.resolveAssetSource(navSource);
  const screenWidth = Dimensions.get('window').width;
  const navHeight = navH * (screenWidth / navW);

  // Mock post interactions state
  const [likes, setLikes] = useState({ post1: 12, post2: 8, post3: 15 });
  const [liked, setLiked] = useState({ post1: false, post2: false, post3: false });

  const toggleLike = (postId) => {
    setLiked(prev => ({ ...prev, [postId]: !prev[postId] }));
    setLikes(prev => ({
      ...prev,
      [postId]: liked[postId] ? prev[postId] - 1 : prev[postId] + 1
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('ProfileScreen')}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }}
            style={styles.headerAvatar}
          />
        </TouchableOpacity>
        <View style={styles.searchBarContainer}>
          <Ionicons name="search" size={20} color="#7A8B9E" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search professionals..."
            placeholderTextColor="#7A8B9E"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.chatButton}>
          <MaterialCommunityIcons name="message-processing" size={26} color="#003580" />
        </TouchableOpacity>
      </View>

      {/* Main Content ScrollView */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Welcome Card */}
        <View style={styles.welcomeCard}>
          <View style={styles.welcomeIconContainer}>
            <Ionicons name="checkmark-circle" size={28} color="#003580" />
          </View>
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>Welcome to TAS Network</Text>
            <Text style={styles.welcomeDescription}>
              Connect, collaborate and grow your business community with professional accountants across Texcity.
            </Text>
          </View>
        </View>

        {/* Post 1 (David Miller) */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' }}
              style={styles.postAvatar}
            />
            <View style={styles.postHeaderInfo}>
              <Text style={styles.postAuthorName}>David Miller</Text>
              <Text style={styles.postAuthorSubtitle}>Tax Strategist • 2h ago</Text>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#7A8B9E" />
            </TouchableOpacity>
          </View>

          <Text style={styles.postBodyText}>
            Just completed a major business growth phase with Texcity Retail Group. Integrating new digital tax filing workflows has improved efficiency by 40%. Excited to see local businesses embracing modernization! 📈 #Accountancy #Growth #TASNetwork
          </Text>

          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600' }}
            style={styles.postImage}
            resizeMode="cover"
          />

          <View style={styles.postDivider} />

          <View style={styles.postActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => toggleLike('post1')}>
              <Ionicons
                name={liked.post1 ? 'thumbs-up' : 'thumbs-up-outline'}
                size={20}
                color={liked.post1 ? '#003580' : '#5E6C84'}
              />
              <Text style={[styles.actionText, liked.post1 && styles.activeActionText]}>
                Like ({likes.post1})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="chatbubble-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Comment</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share-social-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Post 2 (Sarah Jenkins) */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }}
              style={styles.postAvatar}
            />
            <View style={styles.postHeaderInfo}>
              <Text style={styles.postAuthorName}>Sarah Jenkins</Text>
              <Text style={styles.postAuthorSubtitle}>CPA • Tax Expert • 4h ago</Text>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#7A8B9E" />
            </TouchableOpacity>
          </View>

          <Text style={styles.postBodyText}>
            Important Update: The latest regulatory changes regarding R&D tax credits for small businesses have been finalized. It's crucial for tech startups in our network to review their eligibility before the Q4 deadline. DM me for a quick consultation if you're unsure how these impact your filing. 🏛️ #TaxUpdates #Compliance #FinTech
          </Text>

          <View style={styles.postDivider} />

          <View style={styles.postActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => toggleLike('post2')}>
              <Ionicons
                name={liked.post2 ? 'thumbs-up' : 'thumbs-up-outline'}
                size={20}
                color={liked.post2 ? '#003580' : '#5E6C84'}
              />
              <Text style={[styles.actionText, liked.post2 && styles.activeActionText]}>
                Like ({likes.post2})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="chatbubble-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Comment</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share-social-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Post 3 (Michael Chen) */}
        <View style={styles.postCard}>
          <View style={styles.postHeader}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150' }}
              style={styles.postAvatar}
            />
            <View style={styles.postHeaderInfo}>
              <Text style={styles.postAuthorName}>Michael Chen</Text>
              <Text style={styles.postAuthorSubtitle}>Senior Auditor • 6h ago</Text>
            </View>
            <TouchableOpacity style={styles.moreButton}>
              <Ionicons name="ellipsis-horizontal" size={20} color="#7A8B9E" />
            </TouchableOpacity>
          </View>

          <Text style={styles.postBodyText}>
            Automation isn't about replacing accountants; it's about elevating our role to strategic advisors. By leveraging AI for data entry, we can focus on what really matters: providing actionable insights that drive business strategy. 🧠 #AccountingInsights #FutureOfWork #AI
          </Text>

          <View style={styles.postDivider} />

          <View style={styles.postActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => toggleLike('post3')}>
              <Ionicons
                name={liked.post3 ? 'thumbs-up' : 'thumbs-up-outline'}
                size={20}
                color={liked.post3 ? '#003580' : '#5E6C84'}
              />
              <Text style={[styles.actionText, liked.post3 && styles.activeActionText]}>
                Like ({likes.post3})
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="chatbubble-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Comment</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="share-social-outline" size={20} color="#5E6C84" />
              <Text style={styles.actionText}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNavContainer}>
        <TouchableOpacity 
          style={styles.activeTab}
          onPress={() => navigation.navigate('Home')}
        >
          <Ionicons name="home" size={20} color="#74C043" />
          <Text style={styles.activeTabText}>Home</Text>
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
    height: 60,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E8F0',
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  searchBarContainer: {
    flex: 1,
    height: 38,
    backgroundColor: '#F0F2F5',
    borderRadius: 19,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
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
  chatButton: {
    padding: 4,
  },
  scrollContent: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    gap: 12,
  },
  welcomeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  welcomeIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: '#EAEFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#003580',
    marginBottom: 4,
  },
  welcomeDescription: {
    fontSize: 13,
    color: '#5E6C84',
    lineHeight: 18,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#091E42',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  postHeaderInfo: {
    flex: 1,
  },
  postAuthorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003580',
  },
  postAuthorSubtitle: {
    fontSize: 12,
    color: '#7A8B9E',
    marginTop: 2,
  },
  moreButton: {
    padding: 4,
  },
  postBodyText: {
    fontSize: 14,
    color: '#172B4D',
    lineHeight: 20,
    marginBottom: 12,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
  },
  postDivider: {
    height: 1,
    backgroundColor: '#EAEFFF',
    marginVertical: 8,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 6,
  },
  actionText: {
    fontSize: 13,
    color: '#5E6C84',
    fontWeight: '500',
  },
  activeActionText: {
    color: '#003580',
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

export default HomeScreen;
