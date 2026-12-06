import type { Plugin } from "solana-agent-kit";
import buySendoffTokenAction from "./actions/buySendoffToken";
import getSendoffTokenAction from "./actions/getSendoffToken";
import launchSendoffTokenAction from "./actions/launchSendoffToken";
import listSendoffLaunchesAction from "./actions/listSendoffLaunches";
import sellSendoffTokenAction from "./actions/sellSendoffToken";
import {
  buySendoffToken,
  getSendoffToken,
  launchSendoffToken,
  listSendoffLaunches,
  sellSendoffToken,
} from "./tools";

const SendoffPlugin = {
  name: "sendoff",
  methods: {
    launchSendoffToken,
    buySendoffToken,
    sellSendoffToken,
    getSendoffToken,
    listSendoffLaunches,
  },
  actions: [
    launchSendoffTokenAction,
    buySendoffTokenAction,
    sellSendoffTokenAction,
    getSendoffTokenAction,
    listSendoffLaunchesAction,
  ],
  initialize: function (): void {
    Object.entries(this.methods).forEach(([methodName, method]) => {
      if (typeof method === "function") {
        this.methods[methodName] = method;
      }
    });
  },
} satisfies Plugin;

export default SendoffPlugin;
export {
  buySendoffToken,
  getSendoffToken,
  launchSendoffToken,
  listSendoffLaunches,
  sellSendoffToken,
};
