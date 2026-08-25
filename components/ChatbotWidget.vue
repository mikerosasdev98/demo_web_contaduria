<template>
  <div class="chatbot-container">
    <!-- Floating Trigger Button (Black & Gold) -->
    <button 
      class="chat-floating-trigger" 
      @click="chatStore.toggleChat"
      :class="{ 'active': chatStore.isOpen }"
      aria-label="Abrir Asistente Contable"
    >
      <div v-if="!chatStore.isOpen" class="trigger-icon-wrap">
        <span class="unread-pulse-badge" v-if="chatStore.unreadCount > 0">1</span>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fbbf24" stroke-width="2.2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <div v-else class="trigger-icon-wrap">
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#ffffff" stroke-width="2.5">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </div>
    </button>

    <!-- Chat Window Modal -->
    <transition name="chat-fade">
      <div v-if="chatStore.isOpen" class="chat-window">
        <!-- Chat Header -->
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-avatar-glass">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fbbf24" stroke-width="2.5">
                <rect x="2" y="4" width="20" height="16" rx="4"></rect>
                <path d="M7 15h0M7 9h0M12 9h5M12 15h5"></path>
              </svg>
              <span class="chat-online-dot"></span>
            </div>
            <div>
              <div class="chat-bot-title">Asistente Virtual Contable</div>
              <div class="chat-bot-status">En línea | Atención Inmediata</div>
            </div>
          </div>
          <button class="chat-close-btn" @click="chatStore.closeChat" aria-label="Cerrar chat">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <!-- Chat Body / Messages -->
        <div class="chat-messages-body" ref="messagesContainer">
          <div 
            v-for="msg in chatStore.messages" 
            :key="msg.id"
            class="chat-msg-wrapper"
            :class="{ 'msg-bot': msg.sender === 'bot', 'msg-user': msg.sender === 'user' }"
          >
            <div class="chat-bubble">
              <div class="msg-text" v-html="formatMessageText(msg.text)"></div>
              <span class="msg-time">{{ msg.timestamp }}</span>
            </div>

            <!-- Options Pills -->
            <div v-if="msg.options && msg.options.length" class="options-pills-row">
              <button 
                v-for="(opt, oIdx) in msg.options" 
                :key="oIdx"
                class="option-pill"
                @click="chatStore.handleOptionClick(opt)"
              >
                <span>{{ opt.label }}</span>
              </button>
            </div>
          </div>

          <!-- Typing Indicator -->
          <div v-if="chatStore.isTyping" class="chat-msg-wrapper msg-bot">
            <div class="chat-bubble typing-bubble">
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
              <span class="typing-dot"></span>
            </div>
          </div>
        </div>

        <!-- Chat Footer -->
        <div class="chat-footer">
          <form @submit.prevent="handleSend" class="chat-input-form">
            <input 
              type="text" 
              v-model="userInput" 
              placeholder="Escribe tu consulta aquí..."
              class="chat-input-field"
            />
            <button type="submit" class="chat-send-btn" :disabled="!userInput.trim()" aria-label="Enviar">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useChatStore } from '~/stores/chatStore'

const chatStore = useChatStore()
const userInput = ref('')
const messagesContainer = ref<HTMLElement | null>(null)

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

watch(() => chatStore.messages.length, () => {
  scrollToBottom()
})

const handleSend = () => {
  if (!userInput.value.trim()) return
  chatStore.sendUserCustomMessage(userInput.value)
  userInput.value = ''
  scrollToBottom()
}

const formatMessageText = (text: string) => {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>')
}
</script>

<style scoped>
.chatbot-container {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 999;
}

.chat-floating-trigger {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #09090b;
  border: 2px solid #f59e0b;
  color: #fbbf24;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);
  transition: all var(--transition-normal);
  position: relative;
}

.chat-floating-trigger:hover {
  transform: scale(1.08) translateY(-2px);
  background: #18181b;
  box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
}

.unread-pulse-badge {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #d97706;
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
}

/* Chat Modal */
.chat-window {
  position: absolute;
  bottom: 76px;
  right: 0;
  width: 375px;
  height: 520px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 110px);
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-header {
  padding: 16px 18px;
  background: #18181b;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chat-avatar-glass {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #27272a;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.chat-online-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 9px;
  height: 9px;
  background: #f59e0b;
  border: 2px solid #18181b;
  border-radius: 50%;
}

.chat-bot-title {
  font-family: var(--font-heading);
  font-weight: 800;
  font-size: 0.95rem;
  color: #ffffff;
}

.chat-bot-status {
  font-size: 0.72rem;
  color: #a1a1aa;
}

.chat-close-btn {
  background: transparent;
  border: none;
  color: #a1a1aa;
  cursor: pointer;
  padding: 4px;
}

.chat-close-btn:hover {
  color: #ffffff;
}

.chat-messages-body {
  flex-grow: 1;
  padding: 16px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #fbfbfb;
}

.chat-msg-wrapper {
  display: flex;
  flex-direction: column;
  max-width: 88%;
}

.msg-bot { align-self: flex-start; }
.msg-user { align-self: flex-end; }

.chat-bubble {
  padding: 12px 16px;
  border-radius: 16px;
  font-size: 0.88rem;
  line-height: 1.45;
}

.msg-bot .chat-bubble {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  color: #09090b;
  border-bottom-left-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
}

.msg-user .chat-bubble {
  background: #09090b;
  color: #ffffff;
  border-bottom-right-radius: 4px;
}

.msg-time {
  font-size: 0.65rem;
  color: #a1a1aa;
  display: block;
  text-align: right;
  margin-top: 4px;
}

.options-pills-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 8px;
}

.option-pill {
  background: #fef3c7;
  border: 1px solid #fde68a;
  color: #78350f;
  padding: 8px 14px;
  border-radius: var(--radius-full);
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
  transition: all var(--transition-fast);
}

.option-pill:hover {
  background: #fde68a;
  transform: translateX(2px);
}

/* Typing */
.typing-bubble {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 12px 16px;
}

.typing-dot {
  width: 6px;
  height: 6px;
  background: #a1a1aa;
  border-radius: 50%;
  animation: typingBounce 1.4s infinite ease-in-out both;
}

.typing-dot:nth-child(1) { animation-delay: -0.32s; }
.typing-dot:nth-child(2) { animation-delay: -0.16s; }

@keyframes typingBounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}

.chat-footer {
  padding: 12px 14px;
  background: #ffffff;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.chat-input-form {
  display: flex;
  gap: 8px;
}

.chat-input-field {
  flex-grow: 1;
  background: #f4f4f5;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: var(--radius-full);
  padding: 10px 14px;
  font-size: 0.88rem;
  outline: none;
}

.chat-send-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #09090b;
  border: none;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.chat-send-btn:disabled {
  opacity: 0.35;
}

.chat-fade-enter-active, .chat-fade-leave-active {
  transition: all 0.25s ease;
}

.chat-fade-enter-from, .chat-fade-leave-to {
  opacity: 0;
  transform: translateY(15px);
}
</style>
