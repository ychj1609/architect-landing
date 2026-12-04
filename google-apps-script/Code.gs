/**
 * 스프레드시트 → 확장 프로그램 → Apps Script 에 붙여 넣습니다.
 * 배포 → 새 배포 → 유형: 웹 앱
 *   실행 주체: 나
 *   액세스 권한: 모든 사용자
 * 나온 웹 앱 URL(/exec)을 VITE_GOOGLE_SCRIPT_URL 에 넣습니다.
 * 첫 접수 때 열 이름이 헤더로 만들어지고, 이후 행이 추가됩니다.
 */
var SHEET_NAME = '상담신청';

function doGet() {
  return ContentService.createTextOutput('상담 접수 주소입니다. 이 페이지를 직접 열 필요는 없습니다.');
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

    var keys = Object.keys(data);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(keys);
      sheet.setFrozenRows(1);
    }

    var width = Math.max(sheet.getLastColumn(), 1);
    var headers = sheet.getRange(1, 1, 1, width).getValues()[0];
    keys.forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key);
      }
    });

    var row = headers.map(function (key) {
      var value = data[key];
      return value == null ? '' : String(value);
    });
    sheet.appendRow(row);
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput(String(err));
  } finally {
    lock.releaseLock();
  }
}
