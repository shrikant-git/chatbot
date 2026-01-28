//Implementation detail
const conversations = new Map<string, string>();

//Public interface
// export function getLastResponseId(conversationId: string) {
//    return conversations.get(conversationId);
// }

// export function setLastResponseId(conversationId: string, responseId: string) {
//    return conversations.set(conversationId, responseId);
// }

export const conversationRepository = {
   getLastResponseId(conversationId: string) {
      return conversations.get(conversationId);
   },

   setLastResponseId(conversationId: string, responseId: string) {
      return conversations.set(conversationId, responseId);
   },
};
