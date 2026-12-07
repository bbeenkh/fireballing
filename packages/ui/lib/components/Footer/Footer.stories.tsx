import { Meta, StoryObj } from '@storybook/react';
import { Text, View } from 'react-native';
import Footer from '.';

const meta: Meta<typeof Footer> = {
  title: 'Components/Footer',
  component: Footer,
  parameters: {
    layout: 'fullscreen',
  },
};
export default meta;

type Story = StoryObj<typeof Footer>;

export const Default: Story = {
  render: () => (
    <Footer>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-primary">홈</Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          포트폴리오
        </Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          시뮬레이터
        </Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          마이페이지
        </Text>
      </View>
    </Footer>
  ),
};

export const ActivePortfolio: Story = {
  render: () => (
    <Footer>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">홈</Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-primary">
          포트폴리오
        </Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          시뮬레이터
        </Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          마이페이지
        </Text>
      </View>
    </Footer>
  ),
};

export const CustomStyle: Story = {
  render: () => (
    <Footer styleClass={{ root: 'bg-text-primary border-outline' }}>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-primary">홈</Text>
      </View>
      <View className="flex-1 items-center py-xs">
        <Text className="text-label-sm font-medium text-text-tertiary">
          포트폴리오
        </Text>
      </View>
    </Footer>
  ),
};
