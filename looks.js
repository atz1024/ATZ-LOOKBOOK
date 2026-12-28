// 코디는 data/연도.js에 작성합니다. photo는 입력한 경로 그대로 사용합니다.
const looks = [];
const lookIds = new Set();
const archiveYears = [];

function registerLooks(year, rows) {
  archiveYears.push(year);
  for (const row of rows) {
    // 기존 YYMMDD 형식과 새 YYYYMMDD 형식을 모두 지원합니다.
    const match = /^(\d{2}|\d{4})(\d{2})(\d{2})(?:-\d+)?$/.exec(row.id);
    const date = match && [year, match[2], match[3]].join('-');
    if (!match || !String(year).endsWith(match[1]) || !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date || lookIds.has(row.id)) {
      console.error('data/' + year + '.js에서 날짜 또는 중복 ID를 확인하세요.', row.id);
      continue;
    }
    lookIds.add(row.id);
    looks.push({ ...row, date });
  }
}
