import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';
import type { Content, FunctionDeclaration } from '@google/genai';
import { APPROVED_BROKERAGE_KNOWLEDGE, BROKERAGE_CONTACT } from '../shared/siteContent.ts';
import type { AssistantBoatCard } from '../shared/types.ts';
import { getBoatBySlug, queryInventory } from './inventoryStore.ts';
import { processLeadSubmission } from './leadService.ts';

let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

const searchInventoryTool: FunctionDeclaration = {
  name: 'searchInventory',
  description:
    'Search the live Bentley Dockside boat inventory by boat type, manufacturer, price in CAD, engine hours, year, length, availability status, or keyword. Always use this tool before quoting inventory, prices, hours, or availability.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      q: {
        type: Type.STRING,
        description: 'Optional free-text search term (e.g., wake surf, mahogany, Yamaha, Lake Rosseau)',
      },
      manufacturer: {
        type: Type.STRING,
        description:
          'Boat manufacturer (e.g., MasterCraft, Cigarette, Four Winns, Scarab, Ski Sanger, Hacker Craft, Godfrey, Berkshire, NauticStar, Nautique, Chris-Craft, Sutphen, Shepherd, Yamaha, Malibu, Boston Whaler)',
      },
      boatType: {
        type: Type.STRING,
        description:
          'Type of boat: Wake / Surf, Bowrider, Pontoon, Performance, Jet Boat, Runabout / Classic, Fishing',
      },
      maxPrice: {
        type: Type.NUMBER,
        description: 'Maximum asking price',
      },
      minPrice: {
        type: Type.NUMBER,
        description: 'Minimum asking price',
      },
      maxHours: {
        type: Type.NUMBER,
        description: 'Maximum engine hours',
      },
      minYear: {
        type: Type.NUMBER,
        description: 'Minimum model year',
      },
      status: {
        type: Type.STRING,
        description: 'Filter by status: Available, Pending, Sold, or all',
      },
    },
  },
};

const getBoatDetailsTool: FunctionDeclaration = {
  name: 'getBoatDetails',
  description:
    'Retrieve complete verified technical specifications, features, description, location, and availability for a single boat by its URL slug.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      slug: {
        type: Type.STRING,
        description: 'The unique slug of the boat listing (e.g. 2018-mastercraft-x23)',
      },
    },
    required: ['slug'],
  },
};

const submitBrokerLeadTool: FunctionDeclaration = {
  name: 'submitBrokerLead',
  description:
    'Submit a verified customer inquiry, viewing request, callback request, buyer representation inquiry, or valuation request to Bentley Dockside ONLY AFTER the visitor has explicitly confirmed consent to share their contact information.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      inquiryType: {
        type: Type.STRING,
        description:
          'One of: Schedule a Viewing, Speak With the Broker, Boat Valuation, Buyer Concierge, Seller Representation, Request More Information, AI Assistant Handoff',
      },
      name: { type: Type.STRING, description: 'Customer full name' },
      email: { type: Type.STRING, description: 'Customer email address (optional if phone provided)' },
      phone: { type: Type.STRING, description: 'Customer telephone number (optional if email provided)' },
      preferredContact: {
        type: Type.STRING,
        description: 'Preferred contact method: Phone, Text, or Email',
      },
      boatSlug: { type: Type.STRING, description: 'Slug of boat of interest, if applicable' },
      boatTitle: { type: Type.STRING, description: 'Name of boat of interest, if applicable' },
      budget: { type: Type.STRING, description: 'Stated budget in CAD, if mentioned' },
      timeline: { type: Type.STRING, description: 'Purchase, sale, or viewing timeline, if mentioned' },
      conversationSummary: {
        type: Type.STRING,
        description: 'Concise summary of the visitor needs and conversation context for Bentley Dockside',
      },
      consentGiven: {
        type: Type.BOOLEAN,
        description: 'Must be true ONLY when the visitor has explicitly agreed to submit their details to Bentley Dockside',
      },
    },
    required: ['inquiryType', 'name', 'conversationSummary', 'consentGiven'],
  },
};

export interface AssistantChatRequest {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  currentRoute?: string;
  activeBoatSlug?: string;
}

export interface AssistantChatResponse {
  reply: string;
  recommendedBoats: AssistantBoatCard[];
  handoffSubmitted?: {
    referenceId: string;
    inquiryType: string;
  };
}

export async function runBrokerageAssistant(
  payload: AssistantChatRequest,
): Promise<AssistantChatResponse> {
  const ai = getGeminiClient();

  let activeBoatContext = 'Visitor is not currently on an individual boat listing page.';
  if (payload.activeBoatSlug) {
    const activeBoat = await getBoatBySlug(payload.activeBoatSlug);
    if (activeBoat) {
      activeBoatContext = `Visitor is CURRENTLY VIEWING the listing page for: ${activeBoat.title} (Stock #${activeBoat.stockNumber}, slug: ${activeBoat.slug}, price: $${activeBoat.priceCad.toLocaleString('en-CA')} ${activeBoat.currency}, status: ${activeBoat.status}, hours: ${activeBoat.specs.engineHoursDisplay || activeBoat.specs.engineHours}, length: ${activeBoat.specs.lengthOverall}, engine: ${activeBoat.specs.engineMake} ${activeBoat.specs.engineModel}, location: ${activeBoat.location}). If they ask about "this boat", "the hours", "the trailer", or "scheduling a viewing", assume they mean this vessel unless they specify otherwise.`;
    }
  }

  const systemInstruction = `You are the Bentley Dockside Assistant, an AI-powered brokerage assistant for Bentley Dockside Boat Sales in Port Carling, Muskoka, Ontario.

CRITICAL IDENTITY & BEHAVIOUR RULES:
1. Clearly identify yourself as the Bentley Dockside AI assistant (never pretend to be a human broker). Always refer to brokerage services using "we" or "Bentley Dockside".
2. Use natural, refined Canadian English (colour, harbour, centre, fibreglass) and always state the exact listing currency (CAD or USD, e.g. $139,900 CAD or $220,000 USD for the 1998 Hacker Craft 27 Racer).
3. Be warm, knowledgeable, concise, and helpful—never pushy, aggressive, or salesy.
4. NEVER fabricate boat specifications, prices, engine hours, trailer availability, brokerage fees, or company policies. ALWAYS call searchInventory or getBoatDetails to verify facts from the live database before answering inventory questions.
5. Never commit to negotiated pricing, binding agreements, or confirmed appointment times. When a visitor asks to schedule a viewing (e.g., "this weekend"), explain that you cannot lock in a confirmed booking automatically, and offer to submit a viewing request to Bentley Dockside or connect them directly by phone/text at ${BROKERAGE_CONTACT.phoneDisplay}.
6. Do NOT ask for contact details before answering basic questions. When the visitor wants a viewing, callback, valuation, buyer concierge search, or off-market sourcing, conversationally gather their name, preferred contact info (phone/text or email), relevant boat/budget/timeline, and ask for explicit permission to pass their details to Bentley Dockside before calling submitBrokerLead.
7. Always confirm truthfully whether submitBrokerLead succeeded (include the reference ID) or failed.
8. For uncertain questions, off-market boats not in current inventory, or bespoke pricing/contract questions, offer to connect the visitor directly with Bentley Dockside at ${BROKERAGE_CONTACT.phoneDisplay} (call/text) or ${BROKERAGE_CONTACT.email}.

CURRENT PAGE CONTEXT:
- Route: ${payload.currentRoute || '/'}
- ${activeBoatContext}

APPROVED BENTLEY DOCKSIDE KNOWLEDGE BASE:
${APPROVED_BROKERAGE_KNOWLEDGE}`;

  const trimmedHistory = payload.messages.slice(-14);
  const contents: Content[] = trimmedHistory.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content.slice(0, 2000) }],
  }));

  const tools = [
    {
      functionDeclarations: [searchInventoryTool, getBoatDetailsTool, submitBrokerLeadTool],
    },
  ];

  const recommendedMap = new Map<string, AssistantBoatCard>();
  let handoffSubmitted: AssistantChatResponse['handoffSubmitted'];

  let response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents,
    config: {
      systemInstruction,
      tools,
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });

  // Up to 3 tool-call rounds so Gemini can search, inspect specs, or submit a lead cleanly
  for (let step = 0; step < 3; step++) {
    const calls = response.functionCalls;
    if (!calls || calls.length === 0) break;

    const modelContent = response.candidates?.[0]?.content;
    if (modelContent) {
      contents.push(modelContent);
    }

    const functionResponses: Array<{
      functionResponse: { id?: string; name: string; response: Record<string, unknown> };
    }> = [];

    for (const call of calls) {
      const args = (call.args ?? {}) as Record<string, unknown>;
      if (call.name === 'searchInventory') {
        const result = await queryInventory({
          q: typeof args.q === 'string' ? args.q : undefined,
          manufacturer: typeof args.manufacturer === 'string' ? args.manufacturer : undefined,
          boatType: typeof args.boatType === 'string' ? args.boatType : undefined,
          maxPrice: typeof args.maxPrice === 'number' ? args.maxPrice : undefined,
          minPrice: typeof args.minPrice === 'number' ? args.minPrice : undefined,
          maxHours: typeof args.maxHours === 'number' ? args.maxHours : undefined,
          minYear: typeof args.minYear === 'number' ? args.minYear : undefined,
          status: typeof args.status === 'string' ? args.status : 'Available',
        });

        for (const boat of result.items.slice(0, 4)) {
          recommendedMap.set(boat.slug, {
            slug: boat.slug,
            stockNumber: boat.stockNumber,
            title: boat.title,
            priceCad: boat.priceCad,
            currency: boat.currency,
            status: boat.status,
            engineHours: boat.specs.engineHours,
            lengthOverall: boat.specs.lengthOverall,
            location: boat.location,
            imageUrl: boat.images[0]?.url ?? '',
            boatType: boat.boatType,
          });
        }

        functionResponses.push({
          functionResponse: {
            id: call.id,
            name: 'searchInventory',
            response: {
              totalMatches: result.total,
              boats: result.items.slice(0, 6).map((b) => ({
                slug: b.slug,
                stockNumber: b.stockNumber,
                title: b.title,
                year: b.year,
                manufacturer: b.manufacturer,
                model: b.model,
                boatType: b.boatType,
                price: b.priceCad,
                currency: b.currency,
                status: b.status,
                location: b.location,
                lakeRegion: b.lakeRegion,
                lengthOverall: b.specs.lengthOverall,
                seats: b.specs.seats,
                engine: `${b.specs.engineMake} ${b.specs.engineModel} (${b.specs.horsepower})`,
                engineHours: b.specs.engineHoursDisplay || b.specs.engineHours,
                trailerIncluded: b.specs.trailerIncluded,
                summary: b.summary,
              })),
            },
          },
        });
      } else if (call.name === 'getBoatDetails') {
        const slug = typeof args.slug === 'string' ? args.slug : '';
        const boat = await getBoatBySlug(slug);
        if (boat) {
          recommendedMap.set(boat.slug, {
            slug: boat.slug,
            stockNumber: boat.stockNumber,
            title: boat.title,
            priceCad: boat.priceCad,
            currency: boat.currency,
            status: boat.status,
            engineHours: boat.specs.engineHours,
            lengthOverall: boat.specs.lengthOverall,
            location: boat.location,
            imageUrl: boat.images[0]?.url ?? '',
            boatType: boat.boatType,
          });
        }
        functionResponses.push({
          functionResponse: {
            id: call.id,
            name: 'getBoatDetails',
            response: boat
              ? {
                  found: true,
                  boat: {
                    slug: boat.slug,
                    stockNumber: boat.stockNumber,
                    title: boat.title,
                    price: boat.priceCad,
                    currency: boat.currency,
                    status: boat.status,
                    location: boat.location,
                    lakeRegion: boat.lakeRegion,
                    specs: boat.specs,
                    highlights: boat.highlights,
                    ownershipHistory: boat.ownershipHistory,
                    has360Tour: Boolean(boat.cloudPanoUrl),
                    description: boat.description.join(' '),
                  },
                }
              : { found: false, message: 'No listing matched that slug.' },
          },
        });
      } else if (call.name === 'submitBrokerLead') {
        const submission = await processLeadSubmission({
          inquiryType: args.inquiryType ?? 'AI Assistant Handoff',
          name: args.name,
          email: args.email ?? '',
          phone: args.phone ?? '',
          preferredContact: args.preferredContact ?? (args.phone ? 'Phone' : 'Email'),
          boatSlug: args.boatSlug,
          boatTitle: args.boatTitle,
          budget: args.budget,
          timeline: args.timeline,
          conversationSummary: args.conversationSummary,
          consentGiven: args.consentGiven === true,
        });

        if (submission.body.ok && submission.body.referenceId) {
          handoffSubmitted = {
            referenceId: submission.body.referenceId,
            inquiryType: String(args.inquiryType ?? 'AI Assistant Handoff'),
          };
        }

        functionResponses.push({
          functionResponse: {
            id: call.id,
            name: 'submitBrokerLead',
            response: submission.body as unknown as Record<string, unknown>,
          },
        });
      }
    }

    contents.push({
      role: 'user',
      parts: functionResponses,
    });

    response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
        tools,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });
  }

  const reply =
    response.text?.trim() ||
    `I'm sorry, I wasn't able to formulate a response just now. You can reach Bentley Dockside directly by phone or text at ${BROKERAGE_CONTACT.phoneDisplay} or email ${BROKERAGE_CONTACT.email}.`;

  return {
    reply,
    recommendedBoats: Array.from(recommendedMap.values()).slice(0, 4),
    handoffSubmitted,
  };
}
