import React, { memo, useState } from 'react';
import { View, Text, Pressable, Modal, StyleSheet, ViewStyle, TextStyle, Platform } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USASelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface USASelectProps {
  label?: string;
  placeholder?: string;
  options: USASelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: string;
  style?: ViewStyle;
  /** Size: default (40px), small */
  size?: 'default' | 'small';
}

function USASelectInner({
  label,
  placeholder = 'Select one',
  options,
  value,
  onChange,
  disabled = false,
  error,
  style,
  size = 'default',
}: USASelectProps) {
  const theme = useUSWDSTheme();
  const [modalVisible, setModalVisible] = useState(false);
  const { animatedStyle, onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.98 });

  const selectedOption = options.find((o) => o.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;
  const height = size === 'small' ? 32 : 40;
  const paddingH = theme.units(2);

  const triggerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: error ? theme.colors.error : theme.colors['base-light'],
    borderRadius: theme.radius[1],
    backgroundColor: disabled ? theme.colors['base-lightest'] : theme.colors.white,
    minHeight: height,
    paddingHorizontal: paddingH,
    paddingVertical: theme.units(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  const content = (
    <>
      <Text
        style={[
          styles.triggerText,
          {
            color: selectedOption ? theme.colors.ink : theme.colors.base,
            fontSize: theme.fontSizes.body,
          },
        ]}
        numberOfLines={1}
      >
        {displayText}
      </Text>
      <Text style={[styles.chevron, { color: theme.colors.base }]}>▼</Text>
    </>
  );

  const openModal = () => {
    if (disabled) return;
    setModalVisible(true);
  };

  const selectOption = (option: USASelectOption) => {
    if (option.disabled) return;
    onChange?.(option.value);
    setModalVisible(false);
  };

  if (Platform.OS === 'web') {
    return (
      <View style={[styles.wrapper, style]}>
        {label ? (
          <Text style={[styles.label, { color: theme.colors.ink, fontSize: theme.fontSizes.sm, marginBottom: theme.units(0.5) }]}>
            {label}
          </Text>
        ) : null}
        <Pressable
          onPress={openModal}
          disabled={disabled}
          style={({ pressed }) => [triggerStyle, pressed && !disabled && { opacity: 0.92 }]}
          accessibilityRole="button"
          accessibilityLabel={label ?? placeholder}
          accessibilityState={{ expanded: modalVisible }}
        >
          {content}
        </Pressable>
        {error ? (
          <Text style={[styles.error, { color: theme.colors.error, fontSize: theme.fontSizes.sm, marginTop: theme.units(0.5) }]}>
            {error}
          </Text>
        ) : null}
        <Modal visible={modalVisible} transparent animationType="fade">
          <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
            <Animated.View
              entering={FadeInDown.duration(200).springify()}
              style={[styles.modalContent, { backgroundColor: theme.colors.white, borderRadius: theme.radius[2], padding: theme.units(1) }]}
              onStartShouldSetResponder={() => true}
            >
              {options.map((opt) => (
                <Pressable
                  key={opt.value}
                  onPress={() => selectOption(opt)}
                  disabled={opt.disabled}
                  style={[
                    styles.optionRow,
                    {
                      paddingVertical: theme.units(1),
                      paddingHorizontal: theme.units(2),
                      backgroundColor: opt.value === value ? theme.colors['primary-lighter'] : 'transparent',
                      opacity: opt.disabled ? 0.6 : 1,
                    },
                  ]}
                >
                  <Text style={[styles.optionText, { color: theme.colors.ink, fontSize: theme.fontSizes.body }]}>
                    {opt.label}
                  </Text>
                </Pressable>
              ))}
            </Animated.View>
          </Pressable>
        </Modal>
      </View>
    );
  }

  return (
    <View style={[styles.wrapper, style]}>
      {label ? (
        <Text style={[styles.label, { color: theme.colors.ink, fontSize: theme.fontSizes.sm, marginBottom: theme.units(0.5) }]}>
          {label}
        </Text>
      ) : null}
      <Pressable
        onPress={openModal}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        disabled={disabled}
        style={triggerStyle}
        accessibilityRole="button"
        accessibilityLabel={label ?? placeholder}
        accessibilityState={{ expanded: modalVisible }}
      >
        <Animated.View style={[styles.triggerInner, animatedStyle]}>{content}</Animated.View>
      </Pressable>
      {error ? (
        <Text style={[styles.error, { color: theme.colors.error, fontSize: theme.fontSizes.sm, marginTop: theme.units(0.5) }]}>
          {error}
        </Text>
      ) : null}
      <Modal visible={modalVisible} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <Animated.View
            entering={FadeInDown.duration(200).springify()}
            style={[styles.modalContent, { backgroundColor: theme.colors.white, borderRadius: theme.radius[2], padding: theme.units(1) }]}
            onStartShouldSetResponder={() => true}
          >
            {options.map((opt) => (
              <Pressable
                key={opt.value}
                onPress={() => selectOption(opt)}
                disabled={opt.disabled}
                style={[
                  styles.optionRow,
                  {
                    paddingVertical: theme.units(1),
                    paddingHorizontal: theme.units(2),
                    backgroundColor: opt.value === value ? theme.colors['primary-lighter'] : 'transparent',
                    opacity: opt.disabled ? 0.6 : 1,
                  },
                ]}
              >
                <Text style={[styles.optionText, { color: theme.colors.ink, fontSize: theme.fontSizes.body }]}>
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </Animated.View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {},
  label: { fontWeight: '600' },
  triggerText: { flex: 1 },
  triggerInner: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  chevron: { fontSize: 10 },
  error: { fontWeight: '500' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: { maxWidth: 320, width: '100%', maxHeight: '80%' },
  optionRow: { borderRadius: 4 },
  optionText: {},
});

export const USASelect = memo(USASelectInner);
