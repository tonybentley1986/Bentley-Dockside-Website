import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Mail,
  MessageSquare,
  Minus,
  Phone,
  Send,
} from 'lucide-react';
import { BROKERAGE_CONTACT } from '../../shared/siteContent.ts';
import type { AssistantBoatCard, ChatTurnMessage } from '../../shared/types.ts';
import { trackEvent } from '../utils/analytics.ts';
import { formatHours, formatPrice } from '../utils/formatters.ts';
import { SafeImage } from './SafeImage.tsx';

export function BrokerageAssistant() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeBoatSlug = useMemo(() => {
    const match = location.pathname.match(/^\/listings\/([^/]+)$/);
    return match ? decodeURIComponent(match[1]) : undefined;
  }, [location.pathname]);

  const isListingDetailPage = Boolean(activeBoatSlug);

  const [messages, setMessages] = useState<ChatTurnMessage[]>([
    {
      role: 'assistant',
      content:
        'Welcome to Bentley Dockside. I am the Bentley Dockside AI assistant—here to help you browse live Muskoka inventory, compare boats, learn about selling directly from your boathouse, or connect directly with Bentley Dockside. How may I assist you today?',
      timestamp: new Date().toISOString(),
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, sending]);

  const quickPrompts = useMemo(() => {
    if (activeBoatSlug) {
      return [
        'Tell me the hours, engine & trailer details on this boat',
        'Can I schedule a viewing this weekend?',
        'How does this compare to similar available boats?',
      ];
    }
    return [
      'What wake surf boats do you have under $100,000?',
      'Do you have any MasterCraft boats available?',
      'Show me boats with fewer than 300 hours',
      'How does selling my boat from my boathouse work?',
    ];
  }, [activeBoatSlug]);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      trackEvent('ai_assistant_open', {
        route: location.pathname,
        boat_slug: activeBoatSlug,
      });
    }
  };

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || sending) return;

    setErrorMsg(null);
    const userMessage: ChatTurnMessage = {
      role: 'user',
      content: clean,
      timestamp: new Date().toISOString(),
    };

    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput('');
    setSending(true);

    trackEvent('ai_assistant_message', {
      route: location.pathname,
      boat_slug: activeBoatSlug,
    });

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          currentRoute: location.pathname,
          activeBoatSlug,
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        recommendedBoats?: AssistantBoatCard[];
        handoffSubmitted?: { referenceId: string; inquiryType: string };
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setErrorMsg(
          data.error ||
            `Unable to reach the assistant right now. You can call or text Bentley Dockside directly at ${BROKERAGE_CONTACT.phoneDisplay}.`,
        );
        return;
      }

      if (data.handoffSubmitted) {
        trackEvent('ai_lead_submitted', {
          inquiry_type: data.handoffSubmitted.inquiryType,
          boat_slug: activeBoatSlug,
        });
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply!,
          recommendedBoats: data.recommendedBoats,
          handoffSubmitted: data.handoffSubmitted,
          timestamp: new Date().toISOString(),
        },
      ]);
    } catch {
      setErrorMsg(
        `Connection interrupted. Please try again or reach Bentley Dockside at ${BROKERAGE_CONTACT.phoneDisplay}.`,
      );
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div
      className={`fixed right-4 sm:right-6 z-40 ${
        isListingDetailPage ? 'bottom-[70px] lg:bottom-6' : 'bottom-5 sm:bottom-6'
      }`}
    >
      {/* Expanded Conversation Window */}
      {open && (
        <section
          aria-label="Bentley Dockside Assistant"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(580px,calc(100vh-120px))] bg-white border border-[#D6D5CE] shadow-[0_20px_50px_rgba(15,34,58,0.14)] rounded-sm flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#F8F7F4] border-b border-[#E5E4DF] flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#111827]">Bentley Dockside Assistant</p>
              <p className="text-[11px] text-[#64748B]">
                AI Brokerage Guide ·{' '}
                {activeBoatSlug
                  ? `Context: ${activeBoatSlug.replace(/-/g, ' ')}`
                  : 'Muskoka & Ontario Inventory'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize Bentley Dockside Assistant"
              className="w-8 h-8 inline-flex items-center justify-center text-[#475569] hover:text-[#111827] border border-transparent hover:border-[#E5E4DF] rounded-sm cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {/* Direct Human Handoff Bar */}
          <div className="px-4 py-2 bg-white border-b border-[#E5E4DF] flex items-center justify-between gap-2 text-[11px] text-[#475569]">
            <span>Contact Bentley Dockside directly:</span>
            <div className="flex items-center gap-3 shrink-0">
              <a
                href={BROKERAGE_CONTACT.phoneHref}
                onClick={() => trackEvent('human_handoff_click', { channel: 'phone' })}
                className="inline-flex items-center gap-1 font-medium text-[#0F223A] hover:underline"
              >
                <Phone className="w-3 h-3" />
                <span>Call</span>
              </a>
              <a
                href={BROKERAGE_CONTACT.smsHref}
                onClick={() => trackEvent('human_handoff_click', { channel: 'sms' })}
                className="inline-flex items-center gap-1 font-medium text-[#0F223A] hover:underline"
              >
                <MessageSquare className="w-3 h-3" />
                <span>Text</span>
              </a>
              <a
                href={`mailto:${BROKERAGE_CONTACT.email}`}
                onClick={() => trackEvent('human_handoff_click', { channel: 'email' })}
                className="inline-flex items-center gap-1 font-medium text-[#0F223A] hover:underline"
              >
                <Mail className="w-3 h-3" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-white">
            {messages.map((msg, idx) => (
              <div
                key={`${msg.timestamp}-${idx}`}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] px-3.5 py-2.5 text-[13px] leading-relaxed rounded-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0F223A] text-white'
                      : 'bg-[#F8F7F4] text-[#111827] border border-[#E5E4DF]'
                  }`}
                >
                  {msg.content}
                </div>

                {/* Verified Lead Handoff Confirmation */}
                {msg.handoffSubmitted && (
                  <div className="mt-2 w-[88%] border border-[#E5E4DF] bg-[#F8F7F4] p-3 rounded-sm flex items-start gap-2.5 text-xs">
                    <Check className="w-4 h-4 text-[#0F223A] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#111827]">
                        Submitted to Bentley Dockside ({msg.handoffSubmitted.inquiryType})
                      </p>
                      <p className="font-mono text-[11px] text-[#64748B] mt-0.5">
                        Ref: {msg.handoffSubmitted.referenceId}
                      </p>
                    </div>
                  </div>
                )}

                {/* Compact Inline Boat Recommendation Cards */}
                {msg.recommendedBoats && msg.recommendedBoats.length > 0 && (
                  <div className="mt-2.5 w-full space-y-2">
                    {msg.recommendedBoats.map((boat) => (
                      <Link
                        key={boat.slug}
                        to={`/listings/${boat.slug}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 p-2 bg-white border border-[#E5E4DF] hover:border-[#0F223A] rounded-sm transition-colors group"
                      >
                        <div className="w-20 h-15 shrink-0 bg-[#F3F2EE] rounded-sm overflow-hidden">
                          <SafeImage
                            src={boat.imageUrl}
                            alt={boat.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#111827] group-hover:text-[#0F223A] truncate">
                            {boat.title}
                          </p>
                          <p className="font-mono tabular-nums text-xs font-medium text-[#0F223A] mt-0.5">
                            {formatPrice(boat.priceCad, boat.currency)} {boat.currency}
                          </p>
                          <p className="text-[11px] text-[#64748B] truncate mt-0.5">
                            {formatHours(boat.engineHours)} · {boat.lengthOverall} · {boat.status}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0F223A] shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {sending && (
              <div className="flex items-start">
                <div className="bg-[#F8F7F4] border border-[#E5E4DF] px-3.5 py-2.5 rounded-sm text-xs text-[#64748B]">
                  Checking live inventory and brokerage details...
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] p-3 rounded-sm"
              >
                {errorMsg}
              </div>
            )}

            {/* Starter Suggestions (shown at start of conversation) */}
            {messages.length === 1 && !sending && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] text-[#64748B]">Suggested questions</p>
                <div className="flex flex-col gap-1.5">
                  {quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="text-left text-xs text-[#0F223A] bg-[#F8F7F4] hover:bg-[#F3F2EE] border border-[#E5E4DF] px-3 py-2 rounded-sm transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-[#F8F7F4] border-t border-[#E5E4DF] flex items-center gap-2"
          >
            <label htmlFor="bd-assistant-input" className="sr-only">
              Ask the Bentley Dockside Assistant
            </label>
            <input
              id="bd-assistant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={sending}
              placeholder="Ask about boats, hours, selling, or viewings..."
              className="flex-1 px-3 py-2 text-xs bg-white border border-[#D6D5CE] rounded-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#0F223A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="w-9 h-9 inline-flex items-center justify-center bg-[#0F223A] hover:bg-[#173356] disabled:opacity-50 text-white rounded-sm shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Discreet Trigger Button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label={open ? 'Minimize Bentley Dockside Assistant' : 'Open Bentley Dockside Assistant'}
        className="ml-auto flex items-center gap-2.5 px-4 py-3 bg-white hover:bg-[#F8F7F4] text-[#0F223A] border border-[#D6D5CE] hover:border-[#0F223A] shadow-[0_8px_24px_rgba(15,34,58,0.12)] rounded-sm transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 text-[#0F223A]" />
        <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
          {open ? 'Minimize Assistant' : 'Dockside Assistant'}
        </span>
      </button>
    </div>
  );
}
