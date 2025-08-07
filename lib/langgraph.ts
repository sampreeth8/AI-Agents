import { ChatOpenAI } from "@langchain/openai";
import wxflows from "@wxflows/sdk/langchain";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import {
    END,
    MemorySaver,
    MessagesAnnotation,
    START,
    StateGraph,
  } from "@langchain/langgraph";
import SYSTEM_MESSAGE from "@/constants/systemMessage";
import {
    ChatPromptTemplate,
    MessagesPlaceholder,
  } from "@langchain/core/prompts";
import { AIMessage, BaseMessage, SystemMessage, trimMessages } from "@langchain/core/messages";


// Trim the messages to manage conversation history
const trimmer = trimMessages({
    maxTokens: 10,
    strategy: "last",
    tokenCounter: (msgs) => msgs.length,
    includeSystem: true,
    allowPartial: false,
    startOn: "human",
  });
  

// Customers at: https://introspection.apis.stepzen.com/customers -  to import wxflows import curl "url"
// Comments at: https://dummyjson.com/comments


//connecting to wx flows // command used npm install @wxflows/sdk@beta
const toolClient = new wxflows({
    endpoint: process.env.WXFLOWS_API_ENDPOINT || "",
    apikey: process.env.WX_API_KEY,
});

//retiveing the tools from wxflows
const tools = await toolClient.lcTools;
const toolNode = new ToolNode(tools)


export const intializeModel = () =>{
    const modal = new ChatOpenAI({
        apiKey:process.env.OPENAI_API_KEY,
        modelName:"gpt-4o",
        temperature:0.7,
        maxTokens:4096,
        streaming:true,
        callbacks: [
            {
              handleLLMStart: async () => {
                // console.log("🤖 Starting LLM call");
              },
              handleLLMEnd: async (output) => {
                // console.log("🤖 End LLM call", output);
                const usage = output.llmOutput?.usage;
                if (usage) {
                  // console.log("📊 Token Usage:", {
                  //   input_tokens: usage.input_tokens,
                  //   output_tokens: usage.output_tokens,
                  //   total_tokens: usage.input_tokens + usage.output_tokens,
                  //   cache_creation_input_tokens:
                  //     usage.cache_creation_input_tokens || 0,
                  //   cache_read_input_tokens: usage.cache_read_input_tokens || 0,
                  // });
                }
              },
              handleLLMNewToken: async (token: string) => {
                // console.log("🔤 New token:", token);
              },
            },
          ],
      }).bindTools(tools)

      return modal;
}

// Define the function that determines whether to continue or not
function shouldContinue(state: typeof MessagesAnnotation.State) {
    const messages = state.messages;
    const lastMessage = messages[messages.length - 1] as AIMessage;
  
    // If the LLM makes a tool call, then we route to the "tools" node
    if (lastMessage.tool_calls?.length) {
      return "tools";
    }
  
    // If the last message is a tool message, route back to agent
    if (lastMessage.content && lastMessage._getType() === "tool") {
      return "agent";
    }
  
    // Otherwise, we stop (reply to the user)
    return END;
  }

const createWorkflow = () => {
    const model = intializeModel();


    return new StateGraph(MessagesAnnotation).addNode({
        "agent": async (state) => {
                // Create the system message content
                const systemContent =  SYSTEM_MESSAGE;

            // Create the prompt template with system message and messages placeholder
            const promptTemplate = ChatPromptTemplate.fromMessages([
                new SystemMessage(systemContent),
                new MessagesPlaceholder("chat_history"),
            ])

              // Trim the messages to manage conversation history
      const trimmedMessages = await trimmer.invoke(state.messages);

      const prompt = await promptTemplate.invoke({chat_history: trimmedMessages});
      const response = await model.invoke(prompt);

      return { messages: [response] };
        }
    }).addNode("tools",toolNode)
    .addEdge(START,"agent")
    .addConditionalEdges("agent",shouldContinue)
    .addEdge("tools", "agent")
};

export async function submitQuestion(messages: BaseMessage[], chatId: string) {
    const graph = createWorkflow();

      // Create a checkpoint to save the state of the conversation
     const checkpointer = new MemorySaver();
     const app = graph.compile({checkpointer})
     const stream = await app.streamEvents(
        { messages:messages },
        {
          version: "v2",
          configurable: { thread_id: chatId },
          streamMode: "messages",
          runId: chatId,
        }
      );
      return stream;
}