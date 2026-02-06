import React, { memo, useState } from 'react';
import { View, Text, StyleSheet, Pressable, LayoutChangeEvent, Platform } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, FadeIn, FadeOut } from 'react-native-reanimated';
import { useUSWDSTheme } from '../../theme';
import { usePressAnimation } from '../../hooks/usePressAnimation';

export interface USAAccordionItemProps {
  id: string;
  title: string;
  content: React.ReactNode;
  expanded?: boolean;
  onToggle?: (id: string) => void;
}

export interface USAAccordionProps {
  items: USAAccordionItemProps[];
  /** Allow multiple open (bordered style when multiple) */
  multiselect?: boolean;
  /** Bordered variant */
  bordered?: boolean;
  /** Controlled: which ids are open (overrides internal state if provided) */
  expandedIds?: string[];
  onToggle?: (id: string) => void;
}

function AccordionItem({
  id,
  title,
  content,
  expanded,
  onToggle,
  bordered,
  isFirst,
}: USAAccordionItemProps & { bordered?: boolean; isFirst?: boolean }) {
  const theme = useUSWDSTheme();
  const { onPressIn, onPressOut } = usePressAnimation({ scaleActive: 0.998 });
  const rotation = useSharedValue(expanded ? 180 : 0);

  React.useEffect(() => {
    rotation.set(withTiming(expanded ? 180 : 0, { duration: 200 }));
  }, [expanded, rotation]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const borderStyle = bordered && !isFirst
    ? { borderWidth: 1, borderColor: theme.colors['base-lighter'], borderTopWidth: 0 }
    : {};

  return (
    <View style={[styles.item, bordered && !firstItem && borderStyle]}>
      <Pressable
        onPress={() => onToggle?.(id)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        style={[styles.trigger, { paddingVertical: theme.units(1.5), paddingHorizontal: theme.units(2) }]}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        accessibilityLabel={title}
      >
        <View style={styles.triggerInner}>
          <Text style={[styles.title, { color: theme.colors.ink, fontSize: theme.fontSizes.lg }]}>{title}</Text>
          <Animated.View style={chevronStyle}>
            <Text style={[styles.chevron, { color: theme.colors.base }]}>▼</Text>
          </Animated.View>
        </View>
      </Pressable>
      {expanded ? (
        <Animated.View
          entering={FadeIn.duration(150)}
          exiting={FadeOut.duration(100)}
          style={[styles.panel, { paddingHorizontal: theme.units(2), paddingBottom: theme.units(2) }]}
        >
          {typeof content === 'string' ? (
            <Text style={[styles.body, { color: theme.colors.base, fontSize: theme.fontSizes.body }]}>{content}</Text>
          ) : (
            content
          )}
        </Animated.View>
      ) : null}
    </View>
  );
}

function USAAccordionInner({
  items,
  multiselect = false,
  bordered = false,
  expandedIds: controlledIds,
  onToggle,
}: USAAccordionProps) {
  const theme = useUSWDSTheme();
  const [openSet, setOpenSet] = useState<Set<string>>(() => new Set(items.length > 0 ? [items[0].id] : []));
  const expandedIds = controlledIds ?? Array.from(openSet);

  const handleToggle = (id: string) => {
    if (controlledIds !== undefined) {
      onToggle?.(id);
      return;
    }
    setOpenSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else {
        if (!multiselect) next.clear();
        next.add(id);
      }
      return next;
    });
    onToggle?.(id);
  };

  const listStyle = bordered
    ? { borderWidth: 1, borderColor: theme.colors['base-lighter'], borderRadius: theme.radius[2], overflow: 'hidden' }
    : {};

  return (
    <View style={[styles.root, listStyle]}>
      {items.map((item, i) => (
        <AccordionItem
          key={item.id}
          {...item}
          bordered={bordered}
          isFirst={i === 0}
          expanded={expandedIds.includes(item.id)}
          onToggle={handleToggle}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {},
  item: {},
  trigger: {},
  triggerInner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontWeight: '700', flex: 1 },
  chevron: { fontSize: 10 },
  panel: {},
  body: { lineHeight: 22 },
});

export const USAAccordion = memo(USAAccordionInner);
