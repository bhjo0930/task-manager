# Task Manager MCP Server [![GitHub stars](https://img.shields.io/github/stars/bhjo0930/task-manager?style=social)](https://github.com/bhjo0930/task-manager/stargazers)

[![License: MIT with Commons Clause](https://img.shields.io/badge/license-MIT%20with%20Commons%20Clause-blue.svg)](LICENSE)

Claude Code와 통합된 AI 기반 작업 관리 시스템입니다. MCP(Model Context Protocol) 서버로 구현되어 Claude Code에서 직접 사용할 수 있습니다.

## ✨ 주요 기능

- **40개 이상의 MCP 도구** - 완전한 작업 관리 워크플로우
- **Claude Code SDK 통합** - API 키 없이 자체 인증 시스템 사용
- **PRD 파싱** - Product Requirements Document 자동 작업 생성
- **AI 기반 작업 분석** - 복잡도 분석 및 하위 작업 자동 생성
- **태그 시스템** - 프로젝트별/기능별 작업 그룹화
- **의존성 관리** - 작업 간 의존 관계 추적

## 🚀 빠른 시작

### 1. 저장소 클론

```bash
git clone https://github.com/bhjo0930/task-manager.git
cd task-manager
```

### 2. 의존성 설치

```bash
npm install
```

### 3. MCP 서버 설정

`.mcp.json` 파일 생성:

```json
{
  "mcpServers": {
    "task-manager": {
      "command": "node",
      "args": ["mcp-server/server.js"],
      "cwd": "/path/to/task-manager"
    }
  }
}
```

### 4. Claude Code에서 사용

```bash
claude --mcp-config .mcp.json
```

## 🛠️ 사용 가능한 MCP 도구들

### 프로젝트 초기화
- `mcp__task_manager__initialize_project` - 새 프로젝트 초기화
- `mcp__task_manager__models` - AI 모델 설정
- `mcp__task_manager__parse_prd` - PRD 문서에서 작업 생성

### 작업 관리
- `mcp__task_manager__get_tasks` - 작업 목록 조회
- `mcp__task_manager__get_task` - 특정 작업 상세 조회
- `mcp__task_manager__add_task` - 새 작업 추가
- `mcp__task_manager__set_task_status` - 작업 상태 변경
- `mcp__task_manager__next_task` - 다음 작업 추천

### 작업 분석 및 확장
- `mcp__task_manager__analyze_project_complexity` - 프로젝트 복잡도 분석
- `mcp__task_manager__expand_task` - 작업을 하위 작업으로 확장
- `mcp__task_manager__expand_all` - 모든 작업 자동 확장
- `mcp__task_manager__complexity_report` - 복잡도 보고서

### 의존성 관리
- `mcp__task_manager__add_dependency` - 작업 의존성 추가
- `mcp__task_manager__remove_dependency` - 작업 의존성 제거
- `mcp__task_manager__validate_dependencies` - 의존성 검증
- `mcp__task_manager__fix_dependencies` - 의존성 문제 수정

### 태그 관리
- `mcp__task_manager__list_tags` - 태그 목록 조회
- `mcp__task_manager__add_tag` - 새 태그 생성
- `mcp__task_manager__use_tag` - 태그 전환
- `mcp__task_manager__copy_tag` - 태그 복사

### 리서치 기능
- `mcp__task_manager__research` - AI 기반 프로젝트 리서치

## 📋 사용 예제

### 프로젝트 초기화
```bash
# Claude Code에서
mcp__task_manager__initialize_project({"projectRoot": "/path/to/project"})
```

### PRD 파싱
```bash
# PRD 문서에서 작업 자동 생성
mcp__task_manager__parse_prd({
  "projectRoot": "/path/to/project",
  "input": ".taskmaster/docs/prd.txt",
  "research": true
})
```

### 다음 작업 찾기
```bash
# 의존성을 고려한 다음 작업 추천
mcp__task_manager__next_task({"projectRoot": "/path/to/project"})
```

## 🔧 개발 모드

### 테스트 실행

```bash
# MCP 서버 테스트
node test-claude-code-integration.js

# Claude Code SDK 테스트
node test-claude-code-sdk.js

# 전체 테스트
npm test
```

### 로컬 링크

```bash
# 전역 링크 생성
npm link

# 다른 프로젝트에서 사용
npm link task-manager
```

## 🏗️ 아키텍처

- **MCP 서버**: FastMCP 기반 JSON-RPC 2.0 프로토콜
- **AI 통합**: Claude Code SDK 직접 사용
- **작업 저장**: JSON 기반 파일 시스템
- **도구 시스템**: Zod 스키마 기반 매개변수 검증

## 📄 라이선스

MIT License with Commons Clause

## 🤝 기여

이슈와 풀 리퀘스트를 환영합니다!

## 🔗 관련 링크

- [Claude Code 문서](https://docs.anthropic.com/en/docs/claude-code)
- [MCP 프로토콜](https://spec.modelcontextprotocol.io/)
- [FastMCP](https://github.com/jlowin/fastmcp)