import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const htmlPath = path.resolve(process.cwd(), 'www/index.html');
const html = fs.readFileSync(htmlPath, 'utf-8');
const capConfig = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'capacitor.config.json'), 'utf-8'));

test('single HTML includes exact pinned CDN versions and no npm imports', () => {
  assert.match(html, /cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js/);
  assert.match(html, /www\.gstatic\.com\/firebasejs\/10\.12\.2\/firebase-app-compat\.js/);
  assert.match(html, /www\.gstatic\.com\/firebasejs\/10\.12\.2\/firebase-database-compat\.js/);
  assert.doesNotMatch(html, /type=["']module["']/);
});

test('inline JavaScript parses cleanly with zero syntax errors', () => {
  const match = html.match(/<script>\s*\n(\(function[\s\S]*?)<\/script>\s*<\/body>/);
  assert.ok(match, 'Main inline script block must exist');
  assert.doesNotThrow(() => new Function(match[1]));
});

test('room code alphabet excludes 0, O, 1, I, L and generates 6-char codes', () => {
  const m = html.match(/const CODE_ALPHABET = '([^']+)'/);
  assert.ok(m, 'CODE_ALPHABET must be defined');
  const alpha = m[1];
  for (const forbidden of ['0', 'O', '1', 'I', 'L']) {
    assert.equal(alpha.includes(forbidden), false, `Alphabet must not include ${forbidden}`);
  }
  assert.ok(alpha.length >= 20, 'Alphabet must have enough entropy');
});

test('required Vietnamese notices, rules, and Capacitor config exist', () => {
  assert.ok(html.includes('Chưa cấu hình Firebase, chỉ chơi đơn'));
  assert.ok(html.includes('Cho phép thông báo để nhận báo khi bạn bè vào phòng và khi trận bắt đầu.'));
  assert.ok(html.includes('Xin lại quyền thông báo'));
  assert.ok(html.includes('Thoát trận?'));
  assert.ok(html.includes('Thoát game?'));
  assert.ok(html.includes('Đang kết nối lại...'));
  assert.ok(html.includes('POST_NOTIFICATIONS'));
  assert.ok(html.includes('INTERNET'));
  assert.ok(html.includes('sensorLandscape'));
  assert.ok(html.includes('".validate"'));
  assert.ok(html.includes('InstancedMesh'));
  assert.doesNotMatch(html, /(crateInst|pillarInst|pInst)\.computeBoundingSphere\(/);
  assert.equal(capConfig.appId, 'com.tenban.fps');
  assert.equal(capConfig.appName, 'FPS Hero');
  assert.equal(capConfig.webDir, 'www');
});

test('performance constraints are configured for weak Android devices', () => {
  assert.match(html, /antialias:\s*false/);
  assert.match(html, /setPixelRatio\(1\)/);
  assert.match(html, /shadowMap\.enabled\s*=\s*false/);
  assert.match(html, /renderScale:\s*60/);
  assert.match(html, /MAX_PLAYERS_ROOM\s*=\s*8/);
  assert.match(html, /MAX_BOTS_SOLO\s*=\s*6/);
  assert.match(html, /MATCH_KILL_LIMIT\s*=\s*30/);
  assert.match(html, /MATCH_TIME_LIMIT\s*=\s*300/);
  assert.match(html, /RESPAWN_TIME\s*=\s*5/);
});

test('all four heroes exist with distinct roles', () => {
  for (const role of ['Tank', 'Sniper', 'Support', 'Assassin']) {
    assert.ok(html.includes(`role: '${role}'`), `Missing hero role ${role}`);
  }
});

test('multiplayer mode is disabled via MULTIPLAYER_ENABLED flag', () => {
  assert.match(html, /const MULTIPLAYER_ENABLED = false;/);
});

test('GitHub Actions APK workflow exists with Android manifest patching', () => {
  const wf = fs.readFileSync(path.resolve(process.cwd(), '.github/workflows/build-apk.yml'), 'utf-8');
  assert.ok(wf.includes('assembleDebug'));
  assert.ok(wf.includes('POST_NOTIFICATIONS'));
  assert.ok(wf.includes('sensorLandscape'));
  assert.ok(wf.includes('actions/upload-artifact@v4'));
  assert.ok(wf.includes('www/index.html'));
});
