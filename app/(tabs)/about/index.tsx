import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Pressable, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Info, Heart, Send, MessageCircle, CheckCircle } from 'lucide-react-native';
import Colors from '@/constants/colors';
import { useApp } from '@/contexts/AppContext';

export default function AboutScreen() {
  const { addFeedback, feedback } = useApp();
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = useCallback(() => {
    if (!message.trim()) {
      Alert.alert('Required', 'Please enter your message or question.');
      return;
    }
    addFeedback({ name: name.trim(), email: email.trim(), message: message.trim() });
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }, [name, email, message, addFeedback]);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <LinearGradient colors={['#E0F7FA', '#F0F9FB']} style={styles.headerGradient}>
          <View style={styles.aboutIcon}>
            <Info size={28} color={Colors.primary} />
          </View>
          <Text style={styles.aboutTitle}>About This App</Text>
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Purpose</Text>
          <Text style={styles.bodyText}>
            This app is designed to support parents and caregivers of children with gastrostomy tubes (G-tubes). It provides easy-to-understand educational modules covering daily care, feeding techniques, recognizing complications, and emergency preparedness.
          </Text>
          <Text style={styles.bodyText}>
            Our goal is to empower families with the knowledge and confidence needed to provide safe, effective care for their children at home.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How to Use</Text>
          <View style={styles.stepList}>
            <View style={styles.step}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>1</Text></View>
              <Text style={styles.stepText}>Browse educational modules on the Home or Modules tab</Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>2</Text></View>
              <Text style={styles.stepText}>Read each module and mark it as completed</Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>3</Text></View>
              <Text style={styles.stepText}>Save important modules to your favorites</Text>
            </View>
            <View style={styles.step}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>4</Text></View>
              <Text style={styles.stepText}>Test your knowledge with the Quiz tab</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Disclaimer</Text>
          <View style={styles.disclaimerBox}>
            <Heart size={16} color={Colors.error} />
            <Text style={styles.disclaimerText}>
              This app is for educational purposes only and does not replace professional medical advice. Always consult your child's healthcare team for specific medical decisions.
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Credits</Text>
          <Text style={styles.bodyText}>
            Content developed based on evidence-based guidelines for pediatric gastrostomy care. Created with care for families navigating the G-tube journey.
          </Text>
          <Text style={styles.versionText}>Version 1.0.0 (MVP)</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <View style={styles.feedbackHeader}>
            <MessageCircle size={20} color={Colors.primary} />
            <Text style={styles.sectionTitle}>Ask a Question / Feedback</Text>
          </View>

          {submitted && (
            <View style={styles.successBanner}>
              <CheckCircle size={18} color={Colors.success} />
              <Text style={styles.successText}>Thank you! Your feedback has been submitted.</Text>
            </View>
          )}

          <View style={styles.formField}>
            <Text style={styles.label}>Name (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              placeholderTextColor={Colors.textMuted}
              value={name}
              onChangeText={setName}
              testID="feedback-name"
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>Email (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              placeholderTextColor={Colors.textMuted}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              testID="feedback-email"
            />
          </View>

          <View style={styles.formField}>
            <Text style={styles.label}>Message *</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Type your question or feedback here..."
              placeholderTextColor={Colors.textMuted}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              testID="feedback-message"
            />
          </View>

          <Pressable style={styles.submitButton} onPress={handleSubmit} testID="submit-feedback">
            <Send size={18} color={Colors.white} />
            <Text style={styles.submitButtonText}>Submit</Text>
          </Pressable>

          {feedback.length > 0 && (
            <Text style={styles.feedbackCount}>
              {feedback.length} submission{feedback.length !== 1 ? 's' : ''} saved locally
            </Text>
          )}
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    paddingBottom: 40,
  },
  headerGradient: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  aboutIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(8,145,178,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  aboutTitle: {
    fontSize: 24,
    fontWeight: '800' as const,
    color: Colors.text,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 10,
  },
  bodyText: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 23,
    marginBottom: 10,
  },
  stepList: {
    gap: 12,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primaryFaded,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.primary,
  },
  stepText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    paddingTop: 3,
  },
  disclaimerBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: Colors.errorLight,
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: Colors.error,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 13,
    color: '#991B1B',
    lineHeight: 19,
  },
  versionText: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 20,
    marginTop: 28,
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.successLight,
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  successText: {
    fontSize: 14,
    color: '#065F46',
    fontWeight: '600' as const,
  },
  formField: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  textArea: {
    minHeight: 100,
    paddingTop: 12,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  feedbackCount: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
  },
  bottomSpacer: {
    height: 30,
  },
});
