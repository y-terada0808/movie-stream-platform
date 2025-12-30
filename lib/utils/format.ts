/**
 * フォーマット関連のユーティリティ関数
 */

/**
 * 分を時間と分の文字列に変換
 * @param minutes 分
 * @returns "X時間Y分" または "Y分"
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}分`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}時間`;
  }

  return `${hours}時間${remainingMinutes}分`;
}

/**
 * 数値を3桁区切りでフォーマット
 * @param num 数値
 * @returns フォーマットされた文字列
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('ja-JP');
}

