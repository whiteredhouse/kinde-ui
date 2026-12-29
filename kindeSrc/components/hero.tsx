import React from "react";

// Decorative: the headline and the agents from the agentiscale.net hero.
const messages = [
  { agent: "Coordinator", app: "claude", place: "on your laptop", text: "Is the rollout safe?" },
  { agent: "Code Reviewer", app: "antigravity", place: "on build-box", text: "No blocking issues in the code." },
  { agent: "AppSec Engineer", app: "grok", place: "on studio", text: "Found 2 vulnerable packages and patched them." },
];

export const Hero = () => (
  <aside className="as-hero" aria-hidden="true">
    <p className="as-hero-title">
      Your agents. <span>Now a team.</span>
    </p>
    <p className="as-hero-lede">
      Team up your specialised agents in one private network.
    </p>
    <ul className="as-chat">
      {messages.map((message, index) => (
        <li className={index ? "as-say as-answer" : "as-say"} key={message.agent}>
          <span className={`as-app as-app-${message.app}`} />
          <p>{message.text}</p>
          <small>
            {message.agent} {message.place}
          </small>
        </li>
      ))}
    </ul>
  </aside>
);
