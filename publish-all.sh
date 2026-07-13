#!/bin/bash
pnpm -r exec -- sh -c '
  PKG_NAME=$(node -p "require(\"./package.json\").name")
  PKG_VERSION=$(node -p "require(\"./package.json\").version")

  if pnpm view "$PKG_NAME@$PKG_VERSION" version >/dev/null 2>&1; then
    echo "⏭️  $PKG_NAME@$PKG_VERSION already exists in registry, skipping..."
    exit 0
  else
    echo "📦 Publishing $PKG_NAME@$PKG_VERSION..."
    pnpm publish || exit 0
  fi
'
