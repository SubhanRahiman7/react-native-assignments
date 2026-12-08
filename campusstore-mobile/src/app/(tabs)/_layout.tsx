import { NativeTabs } from 'expo-router/native-tabs';

import { Colors } from '@/constants/colors';

export default function TabsLayout() {
  return (
    <NativeTabs
      backgroundColor={Colors.card}
      indicatorColor={Colors.primaryLight}
      iconColor={{ default: Colors.textMuted, selected: Colors.primary }}
      labelStyle={{ selected: { color: Colors.primary } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="explore">
        <NativeTabs.Trigger.Label>Explore</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
