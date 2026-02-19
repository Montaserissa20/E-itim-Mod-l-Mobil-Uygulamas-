import React, { useState, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { CheckCircle, XCircle, RotateCcw, Trophy, ChevronRight } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Colors from '@/constants/colors';
import { quizQuestions } from '@/mocks/modules';

type QuizState = 'intro' | 'active' | 'result';

export default function QuizScreen() {
  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState<boolean>(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const question = quizQuestions[currentQuestion];
  const score = answers.reduce((acc, ans, i) => acc + (ans === quizQuestions[i].correctIndex ? 1 : 0), 0);

  const startQuiz = useCallback(() => {
    setQuizState('active');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
  }, []);

  const handleAnswer = useCallback((index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === question.correctIndex) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  }, [selectedAnswer, question]);

  const nextQuestion = useCallback(() => {
    const newAnswers = [...answers, selectedAnswer!];
    setAnswers(newAnswers);

    if (currentQuestion >= quizQuestions.length - 1) {
      setQuizState('result');
      return;
    }

    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 150, useNativeDriver: true }),
    ]).start();

    setCurrentQuestion((prev) => prev + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  }, [answers, selectedAnswer, currentQuestion, fadeAnim]);

  if (quizState === 'intro') {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.introContent}>
        <LinearGradient colors={['#E0F7FA', '#F0F9FB']} style={styles.introGradient}>
          <View style={styles.introIconWrap}>
            <Text style={styles.introEmoji}>🧠</Text>
          </View>
          <Text style={styles.introTitle}>G-Tube Care Quiz</Text>
          <Text style={styles.introSubtitle}>
            Test your knowledge about gastrostomy tube care and feeding. {quizQuestions.length} questions to help reinforce what you've learned.
          </Text>

          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Text style={styles.infoValue}>{quizQuestions.length}</Text>
              <Text style={styles.infoLabel}>Questions</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoValue}>~3</Text>
              <Text style={styles.infoLabel}>Minutes</Text>
            </View>
            <View style={styles.infoCard}>
              <Text style={styles.infoValue}>MCQ</Text>
              <Text style={styles.infoLabel}>Format</Text>
            </View>
          </View>

          <Pressable style={styles.startButton} onPress={startQuiz} testID="start-quiz">
            <Text style={styles.startButtonText}>Start Quiz</Text>
            <ChevronRight size={20} color={Colors.white} />
          </Pressable>
        </LinearGradient>
      </ScrollView>
    );
  }

  if (quizState === 'result') {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    const passed = percentage >= 60;

    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.resultContent}>
        <View style={[styles.resultHeader, passed ? styles.resultPass : styles.resultFail]}>
          <Trophy size={40} color={passed ? Colors.accent : Colors.textMuted} />
          <Text style={styles.resultScore}>{score}/{quizQuestions.length}</Text>
          <Text style={styles.resultPercentage}>{percentage}%</Text>
          <Text style={styles.resultMessage}>
            {passed ? 'Great job! You have a solid understanding.' : 'Keep learning! Review the modules and try again.'}
          </Text>
        </View>

        <Text style={styles.reviewTitle}>Review Answers</Text>

        {quizQuestions.map((q, i) => {
          const isCorrect = answers[i] === q.correctIndex;
          return (
            <View key={q.id} style={styles.reviewCard}>
              <View style={styles.reviewHeader}>
                {isCorrect ? (
                  <CheckCircle size={20} color={Colors.success} />
                ) : (
                  <XCircle size={20} color={Colors.error} />
                )}
                <Text style={styles.reviewQuestion} numberOfLines={2}>{q.question}</Text>
              </View>
              {!isCorrect && (
                <View style={styles.reviewAnswer}>
                  <Text style={styles.yourAnswer}>Your answer: {q.options[answers[i]]}</Text>
                  <Text style={styles.correctAnswer}>Correct: {q.options[q.correctIndex]}</Text>
                </View>
              )}
              <Text style={styles.explanationText}>{q.explanation}</Text>
            </View>
          );
        })}

        <Pressable style={styles.retryButton} onPress={startQuiz} testID="retry-quiz">
          <RotateCcw size={18} color={Colors.white} />
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.quizContent}>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }]} />
      </View>
      <Text style={styles.questionCount}>
        Question {currentQuestion + 1} of {quizQuestions.length}
      </Text>

      <Animated.View style={[styles.questionContainer, { opacity: fadeAnim }]}>
        <Text style={styles.questionText}>{question.question}</Text>

        <View style={styles.optionsContainer}>
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = index === question.correctIndex;
            const showResult = showExplanation;

            let optionStyle = styles.option;
            let textStyle = styles.optionText;

            if (showResult && isCorrect) {
              optionStyle = { ...styles.option, ...styles.optionCorrect };
              textStyle = { ...styles.optionText, ...styles.optionTextCorrect };
            } else if (showResult && isSelected && !isCorrect) {
              optionStyle = { ...styles.option, ...styles.optionWrong };
              textStyle = { ...styles.optionText, ...styles.optionTextWrong };
            } else if (isSelected) {
              optionStyle = { ...styles.option, ...styles.optionSelected };
            }

            return (
              <Pressable
                key={index}
                style={optionStyle}
                onPress={() => handleAnswer(index)}
                testID={`option-${index}`}
              >
                <View style={styles.optionIndex}>
                  <Text style={styles.optionIndexText}>
                    {String.fromCharCode(65 + index)}
                  </Text>
                </View>
                <Text style={textStyle}>{option}</Text>
                {showResult && isCorrect && <CheckCircle size={18} color={Colors.success} />}
                {showResult && isSelected && !isCorrect && <XCircle size={18} color={Colors.error} />}
              </Pressable>
            );
          })}
        </View>

        {showExplanation && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationLabel}>Explanation</Text>
            <Text style={styles.explanationContent}>{question.explanation}</Text>
          </View>
        )}
      </Animated.View>

      {showExplanation && (
        <Pressable style={styles.nextButton} onPress={nextQuestion} testID="next-question">
          <Text style={styles.nextButtonText}>
            {currentQuestion >= quizQuestions.length - 1 ? 'See Results' : 'Next Question'}
          </Text>
          <ChevronRight size={18} color={Colors.white} />
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  introContent: {
    flexGrow: 1,
  },
  introGradient: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  introIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: 'rgba(8,145,178,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  introEmoji: {
    fontSize: 36,
  },
  introTitle: {
    fontSize: 28,
    fontWeight: '800' as const,
    color: Colors.text,
    marginBottom: 12,
    textAlign: 'center',
  },
  introSubtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 30,
    maxWidth: 320,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    minWidth: 90,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  infoValue: {
    fontSize: 22,
    fontWeight: '800' as const,
    color: Colors.primary,
  },
  infoLabel: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 36,
    borderRadius: 14,
    gap: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  quizContent: {
    padding: 20,
    paddingBottom: 40,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.borderLight,
    borderRadius: 3,
    marginBottom: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  questionCount: {
    fontSize: 13,
    color: Colors.textMuted,
    fontWeight: '600' as const,
    marginBottom: 20,
  },
  questionContainer: {},
  questionText: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.text,
    lineHeight: 28,
    marginBottom: 24,
  },
  optionsContainer: {
    gap: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryFaded,
  },
  optionCorrect: {
    borderColor: Colors.success,
    backgroundColor: Colors.successLight,
  },
  optionWrong: {
    borderColor: Colors.error,
    backgroundColor: Colors.errorLight,
  },
  optionIndex: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.borderLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionIndexText: {
    fontSize: 13,
    fontWeight: '700' as const,
    color: Colors.textSecondary,
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    lineHeight: 21,
  },
  optionTextCorrect: {
    color: '#065F46',
    fontWeight: '600' as const,
  },
  optionTextWrong: {
    color: '#991B1B',
  },
  explanationBox: {
    marginTop: 20,
    backgroundColor: Colors.primaryFaded,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
  },
  explanationLabel: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  explanationContent: {
    fontSize: 14,
    color: Colors.text,
    lineHeight: 20,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    marginTop: 24,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  resultContent: {
    padding: 20,
    paddingBottom: 40,
  },
  resultHeader: {
    alignItems: 'center',
    padding: 30,
    borderRadius: 20,
    marginBottom: 24,
    gap: 8,
  },
  resultPass: {
    backgroundColor: '#FEF3C7',
  },
  resultFail: {
    backgroundColor: Colors.borderLight,
  },
  resultScore: {
    fontSize: 40,
    fontWeight: '800' as const,
    color: Colors.text,
  },
  resultPercentage: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  resultMessage: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 4,
  },
  reviewTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 14,
  },
  reviewCard: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  reviewQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
    lineHeight: 20,
  },
  reviewAnswer: {
    marginBottom: 8,
    paddingLeft: 30,
  },
  yourAnswer: {
    fontSize: 13,
    color: Colors.error,
    marginBottom: 2,
  },
  correctAnswer: {
    fontSize: 13,
    color: Colors.success,
    fontWeight: '600' as const,
  },
  explanationText: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 19,
    paddingLeft: 30,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    marginTop: 16,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  bottomSpacer: {
    height: 30,
  },
});
