# @calendoro/embed-react

Embed a Calendoro booking page in React. It is a drop-in for `@calcom/embed-react`: switching from Cal.com means changing the import.

```sh
npm install @calendoro/embed-react
```

```tsx
import Cal, { getCalApi } from "@calendoro/embed-react";

export function Booking() {
  return <Cal calLink="alice/intro-call" config={{ name: "Ada", email: "ada@example.com" }} style={{ width: "100%", height: 700 }} />;
}

// Events and popups, as with Cal.com:
const cal = await getCalApi();
cal("on", { action: "bookingSuccessfulV2", callback: (e: unknown) => console.log(e) });
cal("modal", { calLink: "alice/intro-call" });
```

`calLink` is `user/slug` on calendoro.com, or a full URL on your verified custom domain. Pass `embedJsUrl="https://book.example.com/compat/cal/embed.js"` to load everything from that domain.

For the plain-script version, see `https://calendoro.com/embed.js`.
