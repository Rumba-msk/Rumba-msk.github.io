// 年表示
document.getElementById('year').textContent = new Date().getFullYear();

// 体験申し込みボタン（メール作成）
document.getElementById('contactBtn').addEventListener('click', function(){
  window.location.href = 'mailto:your.email@example.com?subject=体験レッスン申し込み';
});
