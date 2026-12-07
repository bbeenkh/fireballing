import { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import {
  IconSearch,
  IconHome,
  IconChevronDown,
  IconChevronRight,
  IconChevronLeft,
  IconBell,
  IconBellAlt,
  IconPlus,
  IconInfo,
  IconClose,
  IconSimulator,
  IconMore,
  IconStar,
  IconEdit,
  IconPortfolio,
  IconFlame,
} from '.';
import { colorTokens } from '../../tokens';

const icons = [
  { name: 'IconSearch', Component: IconSearch },
  { name: 'IconHome', Component: IconHome },
  { name: 'IconChevronDown', Component: IconChevronDown },
  { name: 'IconChevronRight', Component: IconChevronRight },
  { name: 'IconChevronLeft', Component: IconChevronLeft },
  { name: 'IconBell', Component: IconBell },
  { name: 'IconBellAlt', Component: IconBellAlt },
  { name: 'IconPlus', Component: IconPlus },
  { name: 'IconInfo', Component: IconInfo },
  { name: 'IconClose', Component: IconClose },
  { name: 'IconSimulator', Component: IconSimulator },
  { name: 'IconMore', Component: IconMore },
  { name: 'IconStar', Component: IconStar },
  { name: 'IconEdit', Component: IconEdit },
  { name: 'IconPortfolio', Component: IconPortfolio },
  { name: 'IconFlame', Component: IconFlame },
];

const meta: Meta = {
  title: 'Assets/Icons',
};
export default meta;

type Story = StoryObj;

export const AllIcons: Story = {
  render: () => (
    <View className="flex-row flex-wrap gap-[16px] p-[24px]">
      {icons.map(({ name, Component }) => (
        <View
          key={name}
          className="items-center gap-[8px] p-[12px] border border-outline rounded-[8px]"
          style={{ width: 120 }}
        >
          <Component size={24} color={colorTokens.textPrimary} />
          <Text className="text-[11px] text-text-tertiary text-center">
            {name}
          </Text>
        </View>
      ))}
    </View>
  ),
};

export const Sizes: Story = {
  render: () => (
    <View className="flex-row items-end gap-[24px] p-[24px]">
      {[16, 20, 24, 32, 40].map(size => (
        <View key={size} className="items-center gap-[8px]">
          <IconFlame size={size} color={colorTokens.primary} />
          <Text className="text-[11px] text-text-tertiary">{size}px</Text>
        </View>
      ))}
    </View>
  ),
};
