/**
 * mcp-server/src/providers/mcp-provider.js
 *
 * Implementation for MCP custom AI SDK provider that integrates with
 * the existing MCP server infrastructure and provider registry.
 * Follows the Claude Code provider pattern for session-based providers.
 */

import { createMCP } from '../custom-sdk/index.js';
import { BaseAIProvider } from '../../../src/ai-providers/base-provider.js';

export class MCPProvider extends BaseAIProvider {
	constructor() {
		super();
		this.name = 'mcp';
		this.session = null; // MCP server session object
	}

	getRequiredApiKeyName() {
		return null; // Claude Code SDK는 API 키가 필요없음
	}

	isRequiredApiKey() {
		return false;
	}

	/**
	 * Override validateAuth to skip API key validation
	 * Claude Code SDK는 자체 인증 시스템 사용
	 * @param {object} params - Parameters to validate
	 */
	validateAuth(params) {
		// Claude Code SDK는 API 키 검증이 불필요
		// 자체 인증 시스템 사용
		return true;
	}

	/**
	 * Creates and returns a Claude Code SDK client instance.
	 * @param {object} params - Parameters for client initialization
	 * @returns {Function} Claude Code SDK client function
	 * @throws {Error} If initialization fails
	 */
	getClient(params) {
		try {
			// Claude Code SDK 클라이언트 생성 (API 키 불필요)
			return createMCP({
				session: this.session,
				defaultSettings: {
					temperature: params.temperature,
					maxTokens: params.maxTokens
				}
			});
		} catch (error) {
			this.handleError('client initialization', error);
		}
	}

	/**
	 * Method called by MCP server on connect events
	 * @param {object} session - MCP session object
	 */
	setSession(session) {
		this.session = session;

		if (!session) {
			this.logger?.warn('Set null session on MCP Provider');
		} else {
			this.logger?.debug('Updated MCP Provider session');
		}
	}

	/**
	 * Get current session status
	 * @returns {boolean} True if session is available and valid
	 */
	hasValidSession() {
		return !!(this.session && this.session.clientCapabilities?.sampling);
	}
}
