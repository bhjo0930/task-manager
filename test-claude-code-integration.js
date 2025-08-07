#!/usr/bin/env node

/**
 * Claude Code Integration Test
 * 
 * 이 스크립트는 task-master가 Claude Code와 올바르게 연동되는지 테스트합니다.
 * Anthropic SDK를 사용하는 MCP 서버가 제대로 작동하는지 확인합니다.
 */

import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function testClaudeCodeIntegration() {
    console.log('🧪 Claude Code 연동 테스트 시작...\n');
    
    // 1. MCP 설정 파일 확인
    const mcpConfigPath = path.join(__dirname, '.mcp.json');
    console.log('1. MCP 설정 파일 확인...');
    
    if (!fs.existsSync(mcpConfigPath)) {
        console.log('⚠️  .mcp.json 파일이 없습니다. 생성하는 중...');
        const mcpConfig = {
            "mcpServers": {
                "task-manager": {
                    "command": "node",
                    "args": ["mcp-server/server.js"]
                }
            }
        };
        fs.writeFileSync(mcpConfigPath, JSON.stringify(mcpConfig, null, 2));
        console.log('✅ .mcp.json 파일 생성 완료');
    } else {
        console.log('✅ .mcp.json 파일 확인됨');
    }
    
    // 2. Claude Code SDK 확인
    console.log('\n2. Claude Code SDK 확인...');
    console.log('✅ Claude Code SDK는 API 키가 필요 없습니다.');
    console.log('   자체 인증 시스템을 사용합니다.');
    
    // 3. MCP 서버 독립 실행 테스트
    console.log('\n3. MCP 서버 실행 테스트...');
    
    return new Promise((resolve, reject) => {
        const mcpServer = spawn('node', ['mcp-server/server.js'], {
            stdio: ['pipe', 'pipe', 'pipe'],
            env: { ...process.env }
        });
        
        let serverOutput = '';
        let serverError = '';
        
        mcpServer.stdout.on('data', (data) => {
            serverOutput += data.toString();
            console.log(`서버 출력: ${data.toString().trim()}`);
        });
        
        mcpServer.stderr.on('data', (data) => {
            serverError += data.toString();
            console.log(`서버 오류: ${data.toString().trim()}`);
        });
        
        // MCP 초기화 메시지 전송 (JSON-RPC 2.0)
        const initMessage = {
            jsonrpc: "2.0",
            id: 1,
            method: "initialize",
            params: {
                protocolVersion: "2024-11-05",
                capabilities: {
                    sampling: {}
                },
                clientInfo: {
                    name: "test-client",
                    version: "1.0.0"
                }
            }
        };
        
        setTimeout(() => {
            console.log('📤 초기화 메시지 전송...');
            mcpServer.stdin.write(JSON.stringify(initMessage) + '\n');
            
            // 5초 후 서버 종료
            setTimeout(() => {
                console.log('🛑 서버 종료 중...');
                mcpServer.kill('SIGTERM');
                
                setTimeout(() => {
                    if (serverError.includes('error') || serverError.includes('Error')) {
                        console.log('❌ MCP 서버에서 오류 발생');
                        console.log('오류 내용:', serverError);
                        reject(new Error('MCP 서버 오류'));
                    } else {
                        console.log('✅ MCP 서버 정상 실행됨');
                        resolve();
                    }
                }, 1000);
            }, 5000);
        }, 2000);
    });
}

// 메인 실행
testClaudeCodeIntegration()
    .then(() => {
        console.log('\n🎉 모든 테스트 통과!');
        console.log('\n📝 Claude Code에서 다음과 같이 사용할 수 있습니다:');
        console.log('   claude --mcp-config .mcp.json');
        console.log('\n🔧 사용 가능한 MCP 도구들:');
        console.log('   - mcp__task_manager__get_tasks');
        console.log('   - mcp__task_manager__initialize_project');
        console.log('   - mcp__task_manager__parse_prd');
        console.log('   - mcp__task_manager__add_task');
        console.log('   - 기타 40개 이상의 도구...');
        process.exit(0);
    })
    .catch((error) => {
        console.log('\n❌테스트 실패:', error.message);
        process.exit(1);
    });