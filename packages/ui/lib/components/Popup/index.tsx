import React from 'react';
import {
  View,
  Text,
  Pressable,
  Modal,
  type PressableProps,
} from 'react-native';
import { twMerge } from '../../utils/twMerge';

interface IPopupProps {
  /** 팝업 표시 여부 */
  visible?: boolean;
  /** 팝업 제목 */
  title?: string;
  /** 팝업 본문 메시지 */
  message?: string;
  /** 팝업 내부 커스텀 콘텐츠 */
  children?: React.ReactNode;
  /** 닫기 콜백 */
  onClose?: () => void;
  /** 확인 버튼 라벨 (기본값: '확인') */
  confirmLabel?: string;
  /** 확인 콜백 */
  onConfirm?: () => void;
  /** 취소 버튼 라벨 (듀얼 버튼 모드, 설정 시 버튼 2개 표시) */
  cancelLabel?: string;
  /** 취소 콜백 */
  onCancel?: () => void;
  /** 확인 버튼 톤. 'danger'는 데이터 삭제 등 되돌릴 수 없는 동작에 쓴다 (기본값: 'default') */
  tone?: 'default' | 'danger';
  /** 제목·본문 정렬 (기본값: 'center') */
  align?: 'center' | 'left';
  className?: string;
}

/**
 * # Popup
 * ---
 * - 간단설명: 모달 팝업/다이얼로그 컴포넌트
 * - 제약사항 및 특이사항:
 *   - cancelLabel 설정 시 듀얼 버튼 모드
 *   - children으로 이미지 등 커스텀 콘텐츠 삽입 가능
 *   - 배경 딤 터치 시 onClose 호출
 * ---
 * @param visible 팝업 표시 여부
 * @param title 팝업 제목
 * @param message 팝업 본문
 * @param confirmLabel 확인 버튼 라벨
 * @param onConfirm 확인 콜백
 * @param cancelLabel 취소 버튼 라벨
 * @param onCancel 취소 콜백
 * @param tone 확인 버튼 톤 ('default' | 'danger')
 * @param align 제목·본문 정렬 ('center' | 'left')
 * ---
 * @example
 * <Popup
 *   visible={showPopup}
 *   title="알림"
 *   message="선택하지 않은 답변이 있어요."
 *   confirmLabel="확인"
 *   onConfirm={() => setShowPopup(false)}
 * />
 */
export function Popup({
  visible = false,
  title,
  message,
  children,
  onClose,
  confirmLabel = '확인',
  onConfirm,
  cancelLabel,
  onCancel,
  tone = 'default',
  align = 'center',
  className,
}: IPopupProps) {
  const isDual = cancelLabel != null;
  const alignClass = align === 'left' ? 'text-left' : 'text-center';

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        className="flex-1 bg-text-primary/40 items-center justify-center"
        onPress={onClose}
      >
        <Pressable
          className={twMerge(
            'bg-surface rounded-md w-[300px] px-gutter py-7',
            className,
          )}
          onPress={e => e.stopPropagation()}
        >
          {title && (
            <Text
              className={twMerge(
                'text-subtitle font-bold text-text-primary mb-md',
                alignClass,
              )}
            >
              {title}
            </Text>
          )}
          {message && (
            <Text
              className={twMerge(
                'text-body-sm text-text-tertiary mb-gutter',
                alignClass,
              )}
            >
              {message}
            </Text>
          )}
          {children && (
            <View
              className={twMerge(
                'mb-gutter',
                align === 'left' ? 'items-start' : 'items-center',
              )}
            >
              {children}
            </View>
          )}
          <View className={isDual ? 'flex-row gap-sm' : ''}>
            {isDual && (
              <Pressable
                className="flex-1 bg-surface-dim rounded-default h-[48px] items-center justify-center active:bg-text-disabled"
                onPress={onCancel ?? onClose}
              >
                <Text className="text-body-sm font-semibold text-text-primary">
                  {cancelLabel}
                </Text>
              </Pressable>
            )}
            <Pressable
              className={twMerge(
                'rounded-default h-[48px] items-center justify-center active:opacity-80',
                tone === 'danger' ? 'bg-danger-strong' : 'bg-primary',
                isDual ? 'flex-1' : 'w-full',
              )}
              onPress={onConfirm ?? onClose}
            >
              <Text className="text-body-sm font-semibold text-on-primary">
                {confirmLabel}
              </Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

export default Popup;
