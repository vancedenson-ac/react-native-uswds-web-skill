import React, { memo } from 'react';
import { View, Text, Pressable, Modal as RNModal, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';
import { USAButton } from '../Button';

export interface USAModalProps {
  visible: boolean;
  onClose: () => void;
  /** Optional title (header) */
  title?: string;
  children: React.ReactNode;
  /** Optional primary action (e.g. "Submit") */
  primaryAction?: { label: string; onPress: () => void };
  /** Optional secondary action */
  secondaryAction?: { label: string; onPress: () => void };
  /** Force full screen on mobile */
  fullScreen?: boolean;
  style?: ViewStyle;
  titleStyle?: TextStyle;
}

function USAModalInner({
  visible,
  onClose,
  title,
  children,
  primaryAction,
  secondaryAction,
  fullScreen = false,
  style,
  titleStyle,
}: USAModalProps) {
  const theme = useUSWDSTheme();

  const content = (
    <Animated.View
      entering={FadeInDown.duration(250).springify()}
      style={[
        styles.content,
        {
          backgroundColor: theme.colors.white,
          borderRadius: theme.radius[2],
          padding: theme.units(3),
          maxWidth: 480,
          ...theme.shadow['4'],
        },
        fullScreen && styles.contentFull,
        style,
      ]}
      onStartShouldSetResponder={() => true}
    >
      {title ? (
        <Text style={[styles.title, { color: theme.colors.ink, fontSize: theme.fontSizes['2xl'], marginBottom: theme.units(2) }, titleStyle]}>
          {title}
        </Text>
      ) : null}
      {typeof children === 'string' ? (
        <Text style={[styles.body, { color: theme.colors.base, fontSize: theme.fontSizes.body, marginBottom: theme.units(2) }]}>
          {children}
        </Text>
      ) : (
        <View style={{ marginBottom: theme.units(2) }}>{children}</View>
      )}
      <View style={[styles.actions, { marginTop: theme.units(2), gap: theme.units(1) }]}>
        {secondaryAction ? (
          <USAButton variant="outline" onPress={secondaryAction.onPress}>
            {secondaryAction.label}
          </USAButton>
        ) : null}
        {primaryAction ? (
          <USAButton onPress={primaryAction.onPress}>{primaryAction.label}</USAButton>
        ) : null}
        {!primaryAction && !secondaryAction ? (
          <USAButton onPress={onClose}>Close</USAButton>
        ) : null}
      </View>
    </Animated.View>
  );

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Animated.View
        entering={FadeIn.duration(200)}
        style={[styles.overlay, { backgroundColor: 'rgba(0,0,0,0.5)' }]}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={styles.centered} pointerEvents="box-none">
          {content}
        </View>
      </Animated.View>
    </RNModal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  content: { width: '100%' },
  contentFull: { maxWidth: '100%', flex: 1 },
  title: { fontWeight: '700' },
  body: { lineHeight: 22 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', flexWrap: 'wrap' },
});

export const USAModal = memo(USAModalInner);
