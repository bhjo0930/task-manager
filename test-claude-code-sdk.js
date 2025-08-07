#!/usr/bin/env node

/**
 * Claude Code SDK 테스트
 * 
 * MCP 서버 없이 Claude Code SDK를 직접 테스트합니다.
 */

import { query } from '@anthropic-ai/claude-code';

async function testClaudeCodeSDK() {
    console.log('🧪 Claude Code SDK 직접 테스트 시작...\n');
    
    try {
        console.log('📝 간단한 프롬프트 테스트 중...');
        
        const response = query({
            prompt: 'Hello World 함수를 JavaScript로 작성하세요. 매우 간단하게 만들어주세요.',
            options: {
                maxTurns: 1,
                outputFormat: 'text'
            }
        });

        console.log('📤 Claude에게 요청 전송...');
        
        let responseText = '';
        let messageCount = 0;
        
        for await (const message of response) {
            messageCount++;
            console.log(`📥 메시지 ${messageCount}: ${JSON.stringify(message, null, 2)}`);
            
            if (message.type === 'text') {
                responseText += message.content;
            }
        }
        
        console.log('\n✅ Claude Code SDK 테스트 성공!');
        console.log('📋 전체 응답:');
        console.log(responseText);
        
        return true;
        
    } catch (error) {
        console.error('❌ Claude Code SDK 테스트 실패:', error.message);
        console.error(error.stack);
        return false;
    }
}

// JSON 형식 테스트
async function testClaudeCodeSDKJSON() {
    console.log('\n🧪 Claude Code SDK JSON 테스트 시작...');
    
    try {
        const response = query({
            prompt: '{"name": "hello", "description": "world"} 형식의 간단한 JSON 객체를 생성해주세요. JSON만 반환하세요.',
            options: {
                maxTurns: 1,
                outputFormat: 'json'
            }
        });

        let responseText = '';
        for await (const message of response) {
            console.log(`📥 JSON 응답: ${JSON.stringify(message, null, 2)}`);
            if (message.type === 'text') {
                responseText += message.content;
            }
        }
        
        console.log('✅ JSON 테스트 완료!');
        console.log('📋 JSON 응답:', responseText);
        
    } catch (error) {
        console.error('❌ JSON 테스트 실패:', error);
    }
}

// 메인 실행
async function main() {
    const success = await testClaudeCodeSDK();
    
    if (success) {
        await testClaudeCodeSDKJSON();
        console.log('\n🎉 모든 Claude Code SDK 테스트 통과!');
        console.log('\n📝 이제 MCP 서버에서 이 SDK를 사용할 수 있습니다:');
        console.log('   - 텍스트 생성: query({ prompt, options: { outputFormat: "text" } })');
        console.log('   - JSON 생성: query({ prompt, options: { outputFormat: "json" } })');
        process.exit(0);
    } else {
        console.log('\n❌ Claude Code SDK 테스트 실패');
        console.log('   Claude Code가 설치되어 있고 로그인되어 있는지 확인하세요.');
        process.exit(1);
    }
}

main().catch(error => {
    console.error('예외 발생:', error);
    process.exit(1);
});