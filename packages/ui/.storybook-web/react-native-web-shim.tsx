/**
 * Storybook web용 react-native shim
 * react-native-web 대신 className을 DOM에 직접 전달하는 경량 래퍼
 * NativeWind 런타임 없이 Tailwind CSS 유틸리티가 적용되도록 함
 */
import React from 'react';

type ViewProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'style'> & {
  className?: string;
  /** RN은 style 배열을 허용한다 — DOM에 넘기기 전에 합친다 */
  style?:
    React.CSSProperties | (React.CSSProperties | false | null | undefined)[];
  /** RN 전용 접근성 props — aria-hidden으로 변환한다 */
  accessibilityElementsHidden?: boolean;
  importantForAccessibility?: string;
};
type TextProps = React.HTMLAttributes<HTMLSpanElement> & { className?: string };
type PressableProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  'role'
> & {
  className?: string;
  onPress?: () => void;
  /** RN 전용 props — DOM으로 흘리지 않고 변환하거나 버린다 */
  hitSlop?: number | object;
  accessibilityRole?: string;
  accessibilityState?: { checked?: boolean; selected?: boolean };
};
type TextInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
  placeholderTextColor?: string;
};

/** RN style 배열을 DOM style 객체 하나로 합친다 */
const flattenStyle = (
  style: ViewProps['style'],
): React.CSSProperties | undefined =>
  Array.isArray(style) ? Object.assign({}, ...style.filter(Boolean)) : style;

export const View = React.forwardRef<HTMLDivElement, ViewProps>(
  (
    {
      children,
      style,
      accessibilityElementsHidden,
      importantForAccessibility,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-rn-view=""
      style={flattenStyle(style)}
      aria-hidden={
        accessibilityElementsHidden ||
        importantForAccessibility === 'no-hide-descendants' ||
        undefined
      }
      {...props}
    >
      {children}
    </div>
  ),
);
View.displayName = 'View';

export const Text = React.forwardRef<HTMLSpanElement, TextProps>(
  ({ children, ...props }, ref) => (
    <span ref={ref} {...props}>
      {children}
    </span>
  ),
);
Text.displayName = 'Text';

/** 중첩된 Pressable 여부 — <button> 안에 <button>이 들어가는 DOM 오류를 피한다 */
const PressableDepthContext = React.createContext(0);

export const Pressable = React.forwardRef<HTMLElement, PressableProps>(
  ({ children, onPress, ...props }, ref) => {
    const depth = React.useContext(PressableDepthContext);
    const {
      disabled,
      hitSlop: _hitSlop,
      accessibilityRole,
      accessibilityState,
      ...rest
    } = props;
    const a11y = {
      role: accessibilityRole,
      'aria-checked': accessibilityState?.checked,
      'aria-selected': accessibilityState?.selected,
    };
    const body = (
      <PressableDepthContext.Provider value={depth + 1}>
        {children}
      </PressableDepthContext.Provider>
    );
    return depth === 0 ? (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type="button"
        data-rn-view=""
        onClick={onPress}
        disabled={disabled}
        {...a11y}
        {...rest}
      >
        {body}
      </button>
    ) : (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        role={accessibilityRole ?? 'button'}
        aria-checked={accessibilityState?.checked}
        aria-selected={accessibilityState?.selected}
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        data-rn-view=""
        onClick={disabled ? undefined : onPress}
        {...(rest as React.HTMLAttributes<HTMLDivElement>)}
      >
        {body}
      </div>
    );
  },
);
Pressable.displayName = 'Pressable';

export const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
  ({ placeholderTextColor, ...props }, ref) => (
    <input
      ref={ref}
      {...props}
      style={{
        ...((props.style as React.CSSProperties) || {}),
        ...(placeholderTextColor
          ? ({
              '--placeholder-color': placeholderTextColor,
            } as React.CSSProperties)
          : {}),
      }}
    />
  ),
);
TextInput.displayName = 'TextInput';

type ModalProps = ViewProps & {
  visible?: boolean;
  transparent?: boolean;
  animationType?: 'none' | 'slide' | 'fade';
  onRequestClose?: () => void;
};

/** visible일 때만 화면 전체를 덮는 오버레이로 렌더 (RN Modal 대체) */
export const Modal = ({ visible = false, children, className }: ModalProps) =>
  visible ? (
    <div
      data-rn-modal=""
      className={className}
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </div>
  ) : null;
Modal.displayName = 'Modal';

// re-export types
export type {
  ViewProps,
  TextProps,
  PressableProps as PressableProps,
  TextInputProps,
  ModalProps,
};
