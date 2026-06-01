#!/bin/zsh
cd "$(dirname "$0")/dist" || exit 1
echo "AI Studio 动画静态预览已启动："
echo "http://127.0.0.1:8787/"
echo ""
echo "关闭这个窗口会停止预览。"
python3 -m http.server 8787 --bind 127.0.0.1
