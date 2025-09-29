#!/bin/bash
cd /home/kavia/workspace/code-generation/personal-notes-manager-169048-169057/notes_api_backend
npm run lint
LINT_EXIT_CODE=$?
if [ $LINT_EXIT_CODE -ne 0 ]; then
  exit 1
fi

