import React, { memo } from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle, Pressable, Platform } from 'react-native';
import Animated from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export type TagVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';

export interface USATagProps {
  children: string | React.ReactNode;
  variant?: TagVariant;
  onPress?: () => void;
  /** Dismissible (show X or press to remove) */
  onDismiss?: () => void;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

function getTagColors(theme: import('../../theme/tokens').USWDSTheme, variant: TagVariant) {
  const c = theme.colors;
  switch (variant) {
    case 'success': return { bg: c['success-lighter'], text: c['success-dark'] };
    case 'warning': return { bg: c['warning-lighter'], text: c['warning-dark'] };
    case 'error': return { bg: c['error-lighter'], text: c['error-dark'] };
    case 'info': return { bg: c['info-lighter'], text: c['info-dark'] };
    case 'outline': return { bg: 'transparent', text: c.base, border: c['base-light'] };
    default: return { bg: c['base-lighter'], text: c['base-darkest'], border: undefined };
  }
}

function USATagInner({ children, variant = 'default', onPress, onDismiss, style, textStyle }: USATagProps) {
  const theme = useUSWDSTheme();
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.98 });
  const { bg, text: textColor, border } = getTagColors(theme, variant);

  const Wrapper = onPress || onDismiss ? Pressable : View;
  const content = (
    <>
      {typeof children === 'string' ? (
        <Text style={[styles.text, { color: textColor, fontSize: theme.fontSizes.sm }, textStyle]}>{children}</Text>
      ) : (
        children
      )}
    </>
  );

  const containerStyle: ViewStyle = {
    backgroundColor: bg,
    borderWidth: border ? 1 : 0,
    borderColor: border,
    borderRadius: theme.radius[1],
    paddingVertical: theme.units(0.5),
    paddingHorizontal: theme.units(1.5),
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  };

  if (Platform.OS === 'web' && (onPress || onDismiss)) {
    return (
      <Pressable
        onPress={onPress ?? onDismiss}
        style={({ pressed }) => [containerStyle, pressed && { opacity: 0.9 }, style]}
      >
        {content}
      </Pressable>
    );
  }

  if (onPress || onDismiss) {
    return (
      <Pressable
        onPress={onPress ?? onDismiss}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[containerStyle, style]}
      >
        <Animated.View style={[styles.inner, animatedStyle]}>{content}</Animated.View>
      </Pressable>
    );
  }

  return <View style={[containerStyle, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  inner: { flexDirection: 'row', alignItems: 'center' },
  text: { fontWeight: '500' },
});

export const USATag = memo(USATagInner);
