import { Send } from "lucide-react";
import type { AssistantSnapshot } from "../../stores/assistantStore";
import { assistantStore } from "../../stores/assistantStore";

interface ChatInputProps {
  snapshot: AssistantSnapshot;
  disabled?: boolean;
}

export function ChatInput({ snapshot, disabled = false }: ChatInputProps) {
  const isSendDisabled = disabled || snapshot.chatBusy || snapshot.modelStatus !== "available" || !snapshot.chatDraft.trim();
  const isInputDisabled = disabled || snapshot.chatBusy || snapshot.modelStatus !== "available";

  const placeholder =
    snapshot.modelStatusDetail?.provider === "cloud"
      ? `Message ${snapshot.modelStatusDetail.selectedChatModel}`
      : "Message local model";

  return (
    <form
      className="chat-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!isSendDisabled) {
          void assistantStore.sendChatMessage();
        }
      }}
    >
      <input
        value={snapshot.chatDraft}
        placeholder={placeholder}
        aria-label={placeholder}
        disabled={isInputDisabled}
        onChange={(event) => assistantStore.setChatDraft(event.target.value)}
      />
      <button
        className="icon-button"
        type="submit"
        title="Send"
        aria-label="Send"
        disabled={isSendDisabled}
      >
        <Send size={15} aria-hidden="true" />
      </button>
    </form>
  );
}
