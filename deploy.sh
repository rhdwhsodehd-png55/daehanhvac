#!/bin/sh
# 대한공조냉동 사이트 GitHub Pages 배포 스크립트
# 사용: sh deploy.sh   (저장소 daehanhvac 가 계정에 이미 있고 Pickle GitHub 연결이 접근 가능해야 함)
set -u
OWNER=rhdwhsodehd-png55
REPO=daehanhvac
URL="https://${OWNER}.github.io/${REPO}/"

echo "== 1) 저장소 확인 =="
if ! gh repo view "${OWNER}/${REPO}" --json name,visibility,url >/dev/null 2>&1; then
  echo "!! ${OWNER}/${REPO} 를 볼 수 없습니다. 저장소가 없거나 Pickle GitHub 연결에 권한이 없습니다."
  exit 2
fi
gh repo view "${OWNER}/${REPO}" --json name,visibility,defaultBranchRef,url

echo "== 2) 푸시 =="
if ! git remote get-url origin >/dev/null 2>&1; then
  git remote add origin "https://github.com/${OWNER}/${REPO}.git"
fi
git push -u origin main || exit 3

echo "== 3) GitHub Pages 켜기 =="
if gh api "repos/${OWNER}/${REPO}/pages" >/dev/null 2>&1; then
  echo "이미 Pages가 켜져 있습니다."
else
  gh api -X POST "repos/${OWNER}/${REPO}/pages" \
    -f 'source[branch]=main' -f 'source[path]=/' 2>&1 || echo "!! Pages 활성화 API 실패(권한 문제 가능)"
fi

echo "== 4) 빌드 대기 후 HTTP 검증 =="
i=0
while [ $i -lt 60 ]; do
  code=$(curl -s -o /tmp/pages_check.html -w '%{http_code}' "$URL")
  if [ "$code" = "200" ] && grep -q '<title>대한공조냉동' /tmp/pages_check.html; then
    echo "OK  HTTP $code  $URL"
    grep -o '<title>[^<]*</title>' /tmp/pages_check.html
    exit 0
  fi
  echo "  ... 대기 ($i) HTTP $code"
  i=$((i+1))
  sleep 10
done
echo "!! 아직 공개되지 않았습니다. 마지막 HTTP $code"
exit 4
