/*
 * Copyright (C) 2025 - present Instructure, Inc.
 *
 * This file is part of Canvas.
 *
 * Canvas is free software: you can redistribute it and/or modify it under
 * the terms of the GNU Affero General Public License as published by the Free
 * Software Foundation, version 3 of the License.
 *
 * Canvas is distributed in the hope that it will be useful, but WITHOUT ANY
 * WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR
 * A PARTICULAR PURPOSE. See the GNU Affero General Public License for more
 * details.
 *
 * You should have received a copy of the GNU Affero General Public License along
 * with this program. If not, see <http://www.gnu.org/licenses/>.
 */

declare module '@pendo/agent' {
  export interface Visitor {
    id: string
    canvasRoles?: string[]
    locale?: string
    [key: string]: any
  }

  export interface Account {
    id: string
    surveyOptOut?: boolean
    [key: string]: any
  }

  export interface PendoConfig {
    apiKey: string
    env: string
    visitor?: Visitor
    account?: Account
    globalKey?: string
    plugins?: any[]
  }

  export interface TrackAgentMetadata {
    agentId: string
    conversationId: string
    messageId: string
    content: string
    modelUsed?: string
    suggestedPrompt?: boolean
    toolsUsed?: string[]
    fileUploaded?: boolean
  }

  export type TrackAgentEventType = 'prompt' | 'agent_response' | 'user_reaction'

  export function initialize(config: PendoConfig): Promise<any>
  export function trackAgent(eventType: TrackAgentEventType, metadata: TrackAgentMetadata): void
  export const Replay: any
  export const VocPortal: any
}

declare global {
  interface Window {
    pendo?: {
      initialize(config: import('@pendo/agent').PendoConfig): Promise<any>
      trackAgent(
        eventType: import('@pendo/agent').TrackAgentEventType,
        metadata: import('@pendo/agent').TrackAgentMetadata
      ): void
      Replay: any
      VocPortal: any
    }
  }
}
