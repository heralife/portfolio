// scripts/figma-to-react 로 생성한 코드를 검수해 고친 버전 (원본: scripts/figma-to-react/out/PositivusButton)
import './Button.css';

/**
 * @param {'primary'|'secondary'|'tertiary'} variant
 */
export default function PositivusButton({ variant = 'primary', children, ...rest }) {
  return (
    // 수정: 페이지 배경을 덮어쓰던 pv 클래스 제거, form 자동 제출을 막는 type 기본값 추가
    <button type="button" className={`gen-btn gen-btn--${variant}`} {...rest}>
      {children}
    </button>
  );
}
