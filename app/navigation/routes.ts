type RouteName = keyof typeof routes;

const routes = {
  allhome: "allHome",
  homes: "home",
  card: "card",
  finance: "finance",
  reward: "reward",
  account: "account",
  cards: "cards",
  scan: "scan",
  profile: "profile",
  ProfilePhoto: "profile Photo",
  login: "login",
  register: "register",
  details: "details",
  opay: "opay",
  transfer: "transfer",
  success: "success",
  share: "share",
  authsuccess: "auth success",
} as const;

export default Object.freeze(routes);
