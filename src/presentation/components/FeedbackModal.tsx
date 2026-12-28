import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  FeedbackSubmissionError,
  submitFeedback,
} from '@/infrastructure/services/FeedbackService';

interface FeedbackModalProps {
  visible: boolean;
  onClose: () => void;
}

const FEEDBACK_CATEGORIES = [
  { value: 'Suggestion', label: 'Mungkahi' },
  { value: 'Bug Report', label: 'Problema' },
  { value: 'Feature Request', label: 'Bagong Kakayahan' },
  { value: 'User Experience', label: 'Kadalian ng Paggamit' },
  { value: 'Other', label: 'Iba pa' },
] as const;

export function FeedbackModal({ visible, onClose }: FeedbackModalProps) {
  const [category, setCategory] = useState<(typeof FEEDBACK_CATEGORIES)[number]['value']>(
    'Suggestion'
  );
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async () => {
    const cleanTitle = title.trim();
    const cleanMessage = message.trim();
    if (!cleanTitle) {
      setErrorMessage('Maglagay muna ng maikling pamagat.');
      return;
    }
    if (!cleanMessage) {
      setErrorMessage('Isulat muna ang iyong puna o mungkahi.');
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);
    try {
      await submitFeedback({ category, rating, title: cleanTitle, message: cleanMessage });
      setIsSubmitted(true);
    } catch (error) {
      setErrorMessage(
        error instanceof FeedbackSubmissionError
          ? 'Hindi maipadala ang feedback sa ngayon. Pakisubukan muli mamaya.'
          : 'Hindi makakonekta. Suriin ang internet at subukan muli.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text style={styles.title}>Feedback at Mungkahi</Text>
              <Text style={styles.subtitle}>
                Ibahagi ang puna o ideya mo para sa Tindahan Helper.
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Isara ang feedback form"
              hitSlop={12}
              style={styles.closeButton}
              onPress={onClose}
            >
              <Ionicons name="close" size={22} color="#374151" />
            </Pressable>
          </View>

          {isSubmitted ? (
            <View style={styles.successState}>
              <View style={styles.successIcon}>
                <Ionicons name="checkmark" size={28} color="#FFFFFF" />
              </View>
              <Text style={styles.successTitle}>Salamat sa feedback mo!</Text>
              <Text style={styles.successMessage}>
                Naitala na namin ito para mas mapaganda pa ang app.
              </Text>
              <Pressable accessibilityRole="button" style={styles.submitButton} onPress={onClose}>
                <Text style={styles.submitButtonText}>Tapos na</Text>
              </Pressable>
            </View>
          ) : (
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.form}
            >
              <Text style={styles.fieldLabel}>Uri ng feedback</Text>
              <View style={styles.categoryList}>
                {FEEDBACK_CATEGORIES.map((item) => {
                  const selected = category === item.value;
                  return (
                    <Pressable
                      key={item.value}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setCategory(item.value)}
                      style={[styles.categoryChip, selected && styles.categoryChipSelected]}
                    >
                      <Text
                        style={[styles.categoryText, selected && styles.categoryTextSelected]}
                      >
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>Rating ng app</Text>
              <View style={styles.ratingRow}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <Pressable
                    key={value}
                    accessibilityRole="button"
                    accessibilityLabel={`${value} sa 5 na bituin`}
                    accessibilityState={{ selected: rating === value }}
                    hitSlop={4}
                    style={styles.ratingButton}
                    onPress={() => setRating(value)}
                  >
                    <Ionicons
                      name={value <= rating ? 'star' : 'star-outline'}
                      size={24}
                      color={value <= rating ? '#D97706' : '#9CA3AF'}
                    />
                  </Pressable>
                ))}
              </View>

              <Text style={styles.fieldLabel}>Maikling pamagat</Text>
              <TextInput
                accessibilityLabel="Maikling pamagat"
                style={styles.titleInput}
                value={title}
                onChangeText={setTitle}
                placeholder="Hal. Mas malinaw na ulat ng benta"
                placeholderTextColor="#9CA3AF"
                maxLength={120}
                returnKeyType="next"
              />

              <Text style={styles.fieldLabel}>Mensahe</Text>
              <TextInput
                accessibilityLabel="Mensahe ng feedback"
                style={styles.messageInput}
                value={message}
                onChangeText={setMessage}
                placeholder="Ikuwento ang puna o mungkahi mo..."
                placeholderTextColor="#9CA3AF"
                multiline
                textAlignVertical="top"
                maxLength={2500}
              />

              {errorMessage ? <Text style={styles.errorMessage}>{errorMessage}</Text> : null}

              <Pressable
                accessibilityRole="button"
                style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                onPress={handleSubmit}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.submitButtonText}>Isumite ang Feedback</Text>
                )}
              </Pressable>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
  },
  sheet: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '92%',
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerText: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 4,
    color: '#6B7280',
    fontSize: 13,
    lineHeight: 19,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  form: {
    paddingBottom: 4,
  },
  fieldLabel: {
    marginTop: 12,
    marginBottom: 7,
    color: '#374151',
    fontSize: 13,
    fontWeight: '700',
  },
  categoryList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
  },
  categoryChipSelected: {
    borderColor: '#0D7A52',
    backgroundColor: '#EAF7F0',
  },
  categoryText: {
    color: '#4B5563',
    fontSize: 12,
    fontWeight: '600',
  },
  categoryTextSelected: {
    color: '#0D7A52',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 6,
  },
  ratingButton: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleInput: {
    minHeight: 48,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    color: '#111827',
    fontSize: 14,
    backgroundColor: '#FFFFFF',
  },
  messageInput: {
    minHeight: 132,
    paddingHorizontal: 12,
    paddingTop: 12,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    color: '#111827',
    fontSize: 14,
    lineHeight: 20,
    backgroundColor: '#FFFFFF',
  },
  errorMessage: {
    marginTop: 10,
    color: '#B91C1C',
    fontSize: 13,
    lineHeight: 18,
  },
  submitButton: {
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#0D7A52',
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  successState: {
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 8,
  },
  successIcon: {
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
    backgroundColor: '#0D7A52',
  },
  successTitle: {
    marginTop: 16,
    color: '#111827',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  successMessage: {
    marginTop: 6,
    color: '#6B7280',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
});
