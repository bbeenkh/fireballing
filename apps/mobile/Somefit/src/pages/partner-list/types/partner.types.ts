/**
 * 상대방 정보 목록 항목
 * - 퍼블리싱 단계용 최소 형태이며, 저장소/서버 연동 시 entities 레이어로 옮긴다
 */
export interface IPartnerSummary {
  /** 식별자 */
  id: string;
  /** 이름 */
  name: string;
  /** MBTI 16유형 */
  mbti: string;
}
