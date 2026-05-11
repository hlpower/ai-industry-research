#!/bin/bash
# AI 产业链学习手册 - 本地服务器启动脚本

cd "$(dirname "$0")"

PORT=8765
URL="http://localhost:$PORT/"

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  📈 AI 产业链投资学习手册"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  访问地址: $URL"
echo "  停止服务: Ctrl + C"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 自动打开浏览器（macOS）
if command -v open &> /dev/null; then
  (sleep 1 && open "$URL") &
fi

# 启动 Python 服务器
if command -v python3 &> /dev/null; then
  python3 -m http.server $PORT
elif command -v python &> /dev/null; then
  python -m http.server $PORT
else
  echo "❌ 错误：未找到 Python。请安装 Python 3 或使用 'npx serve'"
  exit 1
fi
