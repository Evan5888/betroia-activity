#!/usr/bin/env bash
# 创建公开仓库 Evan5888/betroia-activity（若不存在），推送 main，并从 main 仓库根目录开启 GitHub Pages。
# 用法：GH_TOKEN=... ./tools/publish.sh
# 之后日常更新只需提交并 git push origin main，不必再跑本脚本。
set -euo pipefail

REPO="Evan5888/betroia-activity"
BRANCH="main"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

if [[ -z "${GH_TOKEN:-}" ]]; then
  echo "请设置环境变量 GH_TOKEN（需要 repo 和 pages 权限）" >&2
  exit 1
fi

AUTH=( -H "Authorization: Bearer ${GH_TOKEN}" -H "Accept: application/vnd.github+json" -H "X-GitHub-Api-Version: 2022-11-28" )
API="https://api.github.com"
TMP="$(mktemp)"
trap 'rm -f "$TMP"' EXIT

code="$(curl -sS -o "$TMP" -w "%{http_code}" "${AUTH[@]}" "${API}/repos/${REPO}")"
if [[ "$code" == "404" ]]; then
  create="$(curl -sS -o "$TMP" -w "%{http_code}" -X POST "${AUTH[@]}" -H "Content-Type: application/json" \
    "${API}/user/repos" \
    -d '{"name":"betroia-activity","private":false,"description":"Betroia 活动配置与更新记录","has_issues":false,"has_projects":false,"has_wiki":false,"auto_init":false}')"
  if [[ "$create" != "201" ]]; then
    echo "创建仓库失败：HTTP ${create}" >&2
    cat "$TMP" >&2
    exit 1
  fi
  echo "已创建公开仓库 ${REPO}"
elif [[ "$code" == "200" ]]; then
  echo "仓库 ${REPO} 已存在"
else
  echo "查询仓库失败：HTTP ${code}" >&2
  cat "$TMP" >&2
  exit 1
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/${REPO}.git"
else
  git remote add origin "https://github.com/${REPO}.git"
fi

if ! git show-ref --verify --quiet "refs/heads/${BRANCH}"; then
  echo "本地没有 ${BRANCH} 分支" >&2
  exit 1
fi

# 用 token 推送，不把凭证写进 remote URL
git push "https://x-access-token:${GH_TOKEN}@github.com/${REPO}.git" "${BRANCH}:${BRANCH}"
echo "已推送 ${BRANCH}"

# 开启或校正 Pages：main 分支、仓库根目录
pages_code="$(curl -sS -o "$TMP" -w "%{http_code}" "${AUTH[@]}" "${API}/repos/${REPO}/pages")"
if [[ "$pages_code" == "404" ]]; then
  enable="$(curl -sS -o "$TMP" -w "%{http_code}" -X POST "${AUTH[@]}" -H "Content-Type: application/json" \
    "${API}/repos/${REPO}/pages" \
    -d '{"build_type":"legacy","source":{"branch":"main","path":"/"}}')"
  if [[ "$enable" != "201" ]]; then
    echo "开启 GitHub Pages 失败：HTTP ${enable}" >&2
    cat "$TMP" >&2
    exit 1
  fi
  echo "已开启 GitHub Pages（main /）"
else
  update="$(curl -sS -o "$TMP" -w "%{http_code}" -X PUT "${AUTH[@]}" -H "Content-Type: application/json" \
    "${API}/repos/${REPO}/pages" \
    -d '{"build_type":"legacy","source":{"branch":"main","path":"/"}}')"
  if [[ "$update" != "200" && "$update" != "204" ]]; then
    echo "更新 GitHub Pages 设置失败：HTTP ${update}" >&2
    cat "$TMP" >&2
    exit 1
  fi
  echo "GitHub Pages 已指向 main /"
fi

echo "站点地址：https://evan5888.github.io/betroia-activity/"
