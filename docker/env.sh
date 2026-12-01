#!/bin/sh

CONFIG_FILE="/usr/share/nginx/html/scripts/env-config.js"

rm -f "$CONFIG_FILE"
touch "$CONFIG_FILE"

echo "window._env_ = {" >> "$CONFIG_FILE"

while IFS= read -r line || [ -n "$line" ]; do
  case "$line" in
    ""|\#*) continue ;;
  esac
  if printf '%s\n' "$line" | grep -q '='; then
    varname=$(printf '%s\n' "$line" | sed -e 's/=.*//')
    varvalue=$(printf '%s\n' "$line" | sed -e 's/^[^=]*=//')
  else
    continue
  fi
  value=$(printenv "$varname")
  [ -z "$value" ] && value=$varvalue
  echo "  $varname: \"$value\"," >> "$CONFIG_FILE"
done < "/.env"

echo "}" >> "$CONFIG_FILE"