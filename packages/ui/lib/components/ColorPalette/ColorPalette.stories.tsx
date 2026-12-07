import { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';

/**
 * # colors
 * ---
 * - 간단설명: 썸핏 디자인 토큰 컬러 목록 (Storybook 문서용)
 * - 제약사항 및 특이사항:
 *   - 피그마 `디자인시스템_컬러_폰트_v0.0.1`(node 81:1237)의 7색이 원본
 *   - tailwind.config.js / theme.css / index.css 와 값이 동일해야 함
 *   - error, info 는 피그마 팔레트에 없는 시맨틱 색상
 */
const colors = {
  'Primary (Plum)': [
    {
      name: 'primary',
      var: '--color-primary',
      hex: '#8b5fa0',
      figma: 'Color/Secondary/Plum',
    },
    {
      name: 'primary-light',
      var: '--color-primary-light',
      hex: '#f6ebfa',
      figma: 'Color/Secondary/Soft',
    },
    {
      name: 'on-primary',
      var: '--color-on-primary',
      hex: '#ffffff',
      figma: 'Color/Surface',
    },
  ],
  Surface: [
    {
      name: 'background',
      var: '--color-background',
      hex: '#fff8fc',
      figma: 'Color/Background',
    },
    {
      name: 'surface',
      var: '--color-surface',
      hex: '#ffffff',
      figma: 'Color/Surface',
    },
    {
      name: 'surface-dim',
      var: '--color-surface-dim',
      hex: '#f6ebfa',
      figma: 'Color/Secondary/Soft',
    },
    {
      name: 'on-surface',
      var: '--color-on-surface',
      hex: '#5b2e8a',
      figma: 'Color/Text/Main',
    },
    {
      name: 'on-surface-variant',
      var: '--color-on-surface-variant',
      hex: '#c97a9e',
      figma: 'Color/Text/Sub',
    },
  ],
  Border: [
    {
      name: 'outline',
      var: '--color-outline',
      hex: '#f5d8e1',
      figma: 'Color/Border',
    },
    {
      name: 'outline-variant',
      var: '--color-outline-variant',
      hex: '#c97a9e',
      figma: 'Color/Text/Sub',
    },
  ],
  Text: [
    {
      name: 'text-primary',
      var: '--color-text-primary',
      hex: '#5b2e8a',
      figma: 'Color/Text/Main',
    },
    {
      name: 'text-secondary',
      var: '--color-text-secondary',
      hex: '#8b5fa0',
      figma: 'Color/Secondary/Plum',
    },
    {
      name: 'text-tertiary',
      var: '--color-text-tertiary',
      hex: '#c97a9e',
      figma: 'Color/Text/Sub',
    },
    {
      name: 'text-muted',
      var: '--color-text-muted',
      hex: '#c97a9e',
      figma: 'Color/Text/Sub',
    },
    {
      name: 'text-placeholder',
      var: '--color-text-placeholder',
      hex: '#c97a9e',
      figma: 'Color/Text/Sub',
    },
    {
      name: 'text-disabled',
      var: '--color-text-disabled',
      hex: '#f5d8e1',
      figma: 'Color/Border',
    },
  ],
  Semantic: [
    { name: 'error', var: '--color-error', hex: '#ff1744', figma: '—' },
    {
      name: 'on-error',
      var: '--color-on-error',
      hex: '#ffffff',
      figma: 'Color/Surface',
    },
    { name: 'info', var: '--color-info', hex: '#2979ff', figma: '—' },
  ],
  'Brand / Badge': [
    { name: 'kakao', var: '--color-kakao', hex: '#fee500', figma: '—' },
    { name: 'apple', var: '--color-apple', hex: '#1b1b1b', figma: '—' },
    {
      name: 'badge-galaxy',
      var: '--color-badge-galaxy',
      hex: '#517be1',
      figma: '—',
    },
    {
      name: 'badge-solar',
      var: '--color-badge-solar',
      hex: '#ff7d37',
      figma: '—',
    },
    {
      name: 'badge-luna',
      var: '--color-badge-luna',
      hex: '#f3ca65',
      figma: '—',
    },
  ],
};

/**
 * 스와치 위에 올릴 글자색을 밝기로 판별한다
 * ---
 * @param hex `#rrggbb` 형식의 배경색
 */
function isLightColor(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return r * 0.299 + g * 0.587 + b * 0.114 > 150;
}

/**
 * # Swatch
 * ---
 * - 간단설명: 토큰 1개를 색상 칩으로 보여주는 Storybook 전용 컴포넌트
 * ---
 * @param name 토큰 이름 (tailwind 클래스 접미사)
 * @param hex 실제 색상값
 * @param var CSS 변수명
 * @param figma 대응하는 피그마 레이어명
 * ---
 * @example
 * <Swatch name="primary" hex="#8b5fa0" var="--color-primary" figma="Color/Secondary/Plum" />
 */
function Swatch({
  name,
  hex,
  var: cssVar,
  figma,
}: {
  name: string;
  hex: string;
  var: string;
  figma: string;
}) {
  const textColor = isLightColor(hex) ? '#5b2e8a' : '#ffffff';
  return (
    <View
      style={{
        backgroundColor: hex,
        borderRadius: 12,
        padding: 16,
        minWidth: 180,
        borderWidth: 1,
        borderColor: '#f5d8e1',
      }}
    >
      <Text style={{ color: textColor, fontWeight: '600', fontSize: 14 }}>
        {name}
      </Text>
      <Text
        style={{ color: textColor, fontSize: 12, opacity: 0.9, marginTop: 4 }}
      >
        {hex}
      </Text>
      <Text
        style={{ color: textColor, fontSize: 11, opacity: 0.7, marginTop: 8 }}
      >
        {cssVar}
      </Text>
      <Text style={{ color: textColor, fontSize: 11, opacity: 0.7 }}>
        {figma}
      </Text>
    </View>
  );
}

const meta: Meta = {
  title: 'Design Tokens/ColorPalette',
};
export default meta;

type Story = StoryObj;

/**
 * 피그마 디자인시스템 v0.0.1 기준 전체 컬러 토큰
 */
export const AllColors: Story = {
  render: () => (
    <View style={{ gap: 32, backgroundColor: '#fff8fc', padding: 20 }}>
      {Object.entries(colors).map(([group, swatches]) => (
        <View key={group} style={{ gap: 8 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#5b2e8a' }}>
            {group}
          </Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {swatches.map(s => (
              <Swatch key={s.name} {...s} />
            ))}
          </View>
        </View>
      ))}
    </View>
  ),
};
