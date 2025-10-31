import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, FlatList, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function PortfolioScreen() {
  // Animations
  const anim1 = useRef(new Animated.Value(0)).current;
  const anim2 = useRef(new Animated.Value(0)).current;
  const anim3 = useRef(new Animated.Value(0)).current;
  const anim4 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (value: Animated.Value, toValue: number, duration: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(value, { toValue, duration, useNativeDriver: true }),
          Animated.timing(value, { toValue: 0, duration, useNativeDriver: true }),
        ])
      ).start();
    };

    animate(anim1, 20, 5000);
    animate(anim2, -15, 6000);
    animate(anim3, 10, 4500);
    animate(anim4, 25, 7000);
  }, []);

  const projects = [
    { 
      title: '🌞 SunnyScape', 
      desc: 'A wellness app built with TypeScript to help users manage emotions using interactive animations and guided daily activities. Implements mood tracking and stress-relief exercises for daily mental wellness.', 
      language: 'TypeScript', 
      team: ['-'] 
    },
    { 
      title: '🐾 The Pet Project', 
      desc: 'A robust pet database system in Java allowing users to search, filter, and manage pet profiles. Implemented CRUD operations for easy management, aimed to help animal shelters and pet owners efficiently.', 
      language: 'Java', 
      team: ['Deanne Bea', 'Michael Canonizado'] 
    },
    { 
      title: '🏝 Happy Island', 
      desc: 'A tourism-focused website for Catanduanes using TypeScript. Features interactive maps, travel guides, and event listings to engage visitors and promote local tourism.', 
      language: 'TypeScript', 
      team: ['Deanne Bea', 'Michael Canonizado'] 
    },
    { 
      title: '📝 Expression Notation Converter', 
      desc: 'A command-line C program for CS110 that builds and traverses expression trees. Converts infix expressions to prefix and postfix using tree traversal algorithms for accuracy and efficiency.', 
      language: 'C', 
      team: ['Michael Canonizado'] 
    },
    { 
      title: '📊 Sorting Algorithms Analysis', 
      desc: 'A C system analyzing runtime of multiple sorting algorithms. Developed for understanding algorithm efficiency and complexity in real scenarios for the Design and Analysis of Algorithms course.', 
      language: 'C', 
      team: ['Deanne Bea', 'Michael Canonizado'] 
    },
    { 
      title: '🔐 RSA Cipher Tool', 
      desc: 'An encryption and decryption tool using the RSA algorithm. Generates public and private keys for secure communication. A first-year capstone for the Computer Programming 2 course.', 
      language: 'C', 
      team: ['Deanne Bea', 'Michael Canonizado'] 
    },
    { 
      title: '💻 Portfolio Website', 
      desc: 'My personal portfolio website built with HTML as a project requirement for Introduction to Computing. Showcases skills, projects, and professional information in a clean, modern design.', 
      language: 'HTML', 
      team: ['-'] 
    },
  ];

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <LinearGradient
        colors={['#0a0f23', '#141a2e', '#1f2a38']}
        style={styles.gradientBackground}
      />

      {/* Animated Circles */}
      <View style={StyleSheet.absoluteFill}>
        <Animated.View style={[styles.circle, { 
          backgroundColor: 'rgba(100,149,237,0.15)', 
          width: 220, height: 220, top: -60, left: -50, 
          transform: [{ translateY: anim1 }],
        }]} />
        <Animated.View style={[styles.circle, { 
          backgroundColor: 'rgba(147,112,219,0.12)', 
          width: 180, height: 180, top: 120, right: -60, 
          transform: [{ translateY: anim2 }],
        }]} />
        <Animated.View style={[styles.circle, { 
          backgroundColor: 'rgba(138,43,226,0.12)', 
          width: 150, height: 150, top: 260, left: 30,
          transform: [{ translateY: anim3 }],
        }]} />
        <Animated.View style={[styles.circle, { 
          backgroundColor: 'rgba(173,216,230,0.08)', 
          width: 180, height: 180, bottom: 80, right: 40, 
          transform: [{ translateY: anim3 }],
        }]} />

        {[...Array(20)].map((_, i) => (
          <Animated.View key={i} style={[styles.smallCircle, {
            backgroundColor: 'rgba(147,112,219,0.05)',
            width: 12 + i * 2,
            height: 12 + i * 2,
            top: Math.random() * 700,
            left: Math.random() * 350,
            transform: [{ translateY: anim4 }],
          }]} />
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContainer}>
        {/* Hello */}
        <Text style={styles.helloText}>Hello! I'm Simon</Text>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
  source={require('../../assets/images/myphoto.jpg')}
  style={styles.profileImage}
/>

          <Text style={styles.name}>Simon Angelo</Text>
          <Text style={styles.subtitle}>20 | ISTP - T | ♈️</Text>
          <Text style={styles.subtitle}>3rd Year BS Computer Science</Text>
          <Text style={styles.subtitle}>Bicol University College of Science</Text>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.text}>
            Hello! I’m Simon — a passionate student developer and designer. I’m constantly learning and 
            growing, exploring new technologies, and turning ideas into meaningful solutions. 
            Each project helps me improve my skills and understand how to create better digital experiences.
          </Text>
        </View>

        {/* My Philosophy Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Philosophy</Text>
          <Text style={styles.text}>
            Learning never stops, and every challenge is an opportunity to improve and innovate.
          </Text>
        </View>

        {/* Languages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Languages I Work With</Text>
          <View style={styles.skillsContainer}>
            {['Java', 'Python', 'C', 'C++', 'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React Native'].map((lang, index) => (
              <View key={index} style={styles.skillBadge}>
                <Text style={styles.skillText}>{lang}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Projects Section - Horizontal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Projects I’ve Worked On</Text>
          <FlatList
            data={projects}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            snapToInterval={width * 0.75 + 20}
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: 10 }}
            renderItem={({ item }) => (
              <View style={styles.projectCardHorizontal}>
                <Text style={styles.projectTitle}>{item.title}</Text>
                <Text style={styles.text}>{item.desc}</Text>
                <View style={styles.languageBox}>
                  <Text style={styles.languageText}>{item.language}</Text>
                </View>
                <View style={styles.teamContainer}>
                  {item.team.map((member, i) => (
                    <View key={i} style={styles.teamBubble}>
                      <Text style={styles.teamText}>{member}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          />
        </View>

        {/* Contact Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Get in Touch</Text>
          <Text style={styles.text}>Let’s connect — I’d love to collaborate or chat about innovative ideas!</Text>
          <View style={styles.contactRow}>
            <TouchableOpacity onPress={() => Linking.openURL('mailto:simonangelokarlo@gmail.com')} style={styles.contactItem}>
              <Ionicons name="mail-outline" size={28} color="#BB86FC" />
              <Text style={styles.contactText}>Email</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/yourusername')} style={styles.contactItem}>
              <Ionicons name="logo-instagram" size={28} color="#F56040" />
              <Text style={styles.contactText}>Instagram</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com/yourusername')} style={styles.contactItem}>
              <Ionicons name="logo-facebook" size={28} color="#3B82F6" />
              <Text style={styles.contactText}>Facebook</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => Linking.openURL('https://github.com/simon-angelo')} style={styles.contactItem}>
              <Ionicons name="logo-github" size={28} color="#FFFFFF" />
              <Text style={styles.contactText}>GitHub</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.footer}>© 2025 Simon Angelo Karlo S. Narvaez</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  gradientBackground: { ...StyleSheet.absoluteFillObject },
  scrollContainer: { alignItems: 'center', paddingVertical: 20 },

  helloText: { fontSize: 28, fontWeight: '700', color: '#BB86FC', marginBottom: 15, textAlign: 'center' },

  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 25,
    padding: 30,
    width: '95%',
    shadowColor: '#BB86FC',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  profileImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 18,
  },
  name: { fontSize: 24, fontWeight: '700', color: '#E0E0E0', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#A0A0A0', textAlign: 'center', marginTop: 2 },

  section: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 22, marginBottom: 20, width: '95%', shadowColor: '#BB86FC', shadowOpacity: 0.1, shadowRadius: 10, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.1)' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#BB86FC', marginBottom: 12 },
  text: { fontSize: 15, color: '#E0E0E0', lineHeight: 22 },
  skillsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  skillBadge: { backgroundColor: 'rgba(187, 134, 252, 0.2)', borderRadius: 20, paddingVertical: 6, paddingHorizontal: 14 },
  skillText: { color: '#BB86FC', fontWeight: '600' },

  projectCardHorizontal: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 15,
    padding: 16,
    marginHorizontal: 10,
    width: width * 0.75,
    borderWidth: 1,
    borderColor: 'rgba(187, 134, 252, 0.2)',
  },
  projectTitle: { fontSize: 16, fontWeight: '700', color: '#BB86FC', marginBottom: 6 },
  languageBox: { backgroundColor: 'rgba(187, 134, 252, 0.2)', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 10, alignSelf: 'flex-start', marginTop: 6 },
  languageText: { color: '#BB86FC', fontWeight: '600', fontSize: 13 },

  teamContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 6 },
  teamBubble: { backgroundColor: 'rgba(138,43,226,0.2)', borderRadius: 12, paddingVertical: 4, paddingHorizontal: 8 },
  teamText: { color: '#BB86FC', fontWeight: '600', fontSize: 12 },

  contactRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 15 },
  contactItem: { alignItems: 'center', gap: 4 },
  contactText: { fontSize: 12, fontWeight: '600', color: '#BB86FC' },
  footer: { fontSize: 12, color: '#A0A0A0', marginTop: 10, textAlign: 'center' },

  circle: { position: 'absolute', borderRadius: 999 },
  smallCircle: { position: 'absolute', borderRadius: 999 },
});
