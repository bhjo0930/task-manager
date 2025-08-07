# Task Manager MCP 서버 설치 방법

Task Manager를 Claude Code MCP 서버로 사용하는 여러 가지 방법들입니다.

## 방법 1: 로컬 개발 모드 (추천)

프로젝트 디렉토리에서 직접 실행:

```json
// .mcp.json
{
  "mcpServers": {
    "task-manager": {
      "command": "node",
      "args": ["/Users/bhjo0930/workspace/task-manager/mcp-server/server.js"],
      "cwd": "/Users/bhjo0930/workspace/task-manager"
    }
  }
}
```

## 방법 2: npm link 사용

```bash
# 프로젝트 디렉토리에서
cd /Users/bhjo0930/workspace/task-manager
npm link

# 이제 어디서든 사용 가능
```

```json
// .mcp.json
{
  "mcpServers": {
    "task-manager": {
      "command": "task-manager"
    }
  }
}
```

## 방법 3: 직접 경로 지정

```json
// .mcp.json
{
  "mcpServers": {
    "task-manager": {
      "command": "node",
      "args": ["mcp-server/server.js"],
      "cwd": "/Users/bhjo0930/workspace/task-manager"
    }
  }
}
```

## 방법 4: npx로 로컬 실행

```json
// .mcp.json
{
  "mcpServers": {
    "task-manager": {
      "command": "npx",
      "args": ["-y", "/Users/bhjo0930/workspace/task-manager"]
    }
  }
}
```

## 사용법

```bash
# Claude Code 실행
claude --mcp-config .mcp.json

# 또는 특정 설정 파일로
claude --mcp-config /path/to/your/.mcp.json
```

## 도구 확인

Claude Code에서 다음 도구들이 사용 가능합니다:

- `mcp__task_manager__get_tasks` - 작업 목록 조회
- `mcp__task_manager__initialize_project` - 프로젝트 초기화  
- `mcp__task_manager__parse_prd` - PRD 문서 파싱
- `mcp__task_manager__add_task` - 새 작업 추가
- `mcp__task_manager__set_task_status` - 작업 상태 변경
- 기타 40개 이상의 작업 관리 도구...

## 테스트

```bash
# MCP 서버 테스트
node test-claude-code-integration.js

# Claude Code SDK 테스트  
node test-claude-code-sdk.js
```