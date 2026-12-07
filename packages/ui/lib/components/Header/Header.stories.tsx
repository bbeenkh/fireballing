import { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import Header from '.';

const meta: Meta<typeof Header> = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

type Story = StoryObj<typeof Header>;

export const Default: Story = {
  render: () => (
    <Header>
      <View className="flex-row gap-sm items-center">
        <Text className="text-subtitle font-medium tracking-[-1px] text-text-primary">
          썸핏
        </Text>
      </View>
    </Header>
  ),
};

export const WithAction: Story = {
  render: () => (
    <Header>
      <View className="flex-row gap-sm items-center">
        <Text className="text-subtitle font-medium tracking-[-1px] text-text-primary">
          썸핏
        </Text>
      </View>
      <Text className="text-label-md text-text-tertiary">🔔</Text>
    </Header>
  ),
};

export const CustomStyle: Story = {
  render: () => (
    <Header styleClass={{ root: 'bg-text-primary' }}>
      <Text className="text-subtitle font-medium tracking-[-1px] text-on-primary">
        썸핏
      </Text>
    </Header>
  ),
};
