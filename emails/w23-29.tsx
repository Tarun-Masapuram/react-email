import {
  Button,
  Html,
  Text,
  Link,
  Container,
  Hr,
  Img,
  Section,
  Font,
  CodeBlock,
} from "@react-email/components";
import * as React from "react";
import { dracula } from "@react-email/code-block";

export default function Email() {
  return (
    <Html>
      <Container
        style={{
          padding: "20px",
          fontFamily: "sans-serif",
          color: "#000",
        }}
      >
        <Text
          style={{ fontSize: "32px", fontWeight: "bold", lineHeight: "1.4" }}
        >
          0.email frontend is built using react-router framework.
        </Text>

        {/* Author Info */}
        <Section
          style={{
            display: "flex",
            justifyContent: "flex-start",
            marginTop: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* <Img
              src="https://miro.medium.com/v2/resize:fill:48:48/1*BkowEo8gV3XvHWy5qt2J_A.jpeg"
              alt="Ramu Narasinga"
              width="40"
              height="40"
              style={{ borderRadius: "50%" }}
            /> */}
            <Text
              style={{
                fontSize: "16px",
                color: "#444",
                margin: "0",
                textAlign: "left",
              }}
            >
              <Link
                href="https://www.ramunarasinga.com/"
                style={{
                  fontWeight: "500",
                  color: "#000",
                  textDecoration: "underline",
                }}
              >
                Ramu Narasinga
              </Link>{" "}
              · June 24, 2025 · 2 min read ·{" "}
              <Link
                href="https://thinkthroo.com/blog/0-email-frontend-is-built-using-react-router-framework"
                style={{ textDecoration: "underline", color: "#000" }}
              >
                View on thinkthroo
              </Link>
            </Text>
          </div>
        </Section>

        <Hr style={{ margin: "20px 0" }} />

        {/* Article Intro */}
        <Text>
          In this article, we will review how 0.email frontend is built using react-router framework.
          <br></br> We will look at:
        </Text>
        <Text>1. react-router in package.json</Text>
        <Text>2. What is react-router?</Text>

        <Section style={{ textAlign: "center", margin: "14px 0" }}>
          <Img
            src="https://miro.medium.com/v2/resize:fit:1050/1*zR3eb0UOOPyJwgjufZmaig.png"
            alt="post image"
            width="100%"
          />
        </Section>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          react-router in package.json
        </Text>
        <Text>
         I found that 0.email uses react-router framework by looking at its `scripts` objects in package.json file.
          <br></br>
        </Text>
          <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`{
  "name": "@zero/mail",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "react-router dev",
    "build": "react-router build",
    "start": "wrangler dev --port 3000 --show-interactive-dev-session=false",
    "types": "wrangler types",
    "deploy": "wrangler deploy",
    "lint": "eslint ."
  },`}
            language="ts"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
         As you can there is `dev` and `build` scripts in the above code snippets using react-router.
        </Text>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
         What is react-router?
        </Text>
        <Text>React-router is a multi-strategy router for React bridging the
           gap from React<br></br> 18 to React 19. You can use it maximally as a React
            framework or as<br></br> minimally as you want.</Text>
            
            <Link href="https://reactrouter.com/home#getting-started">
          <Text
            style={{
              fontStyle: "italic",
              borderLeft: "4px solid #ccc",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
           You can learn more about react-router
          </Text>
        </Link>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          Picking a mode
        </Text>
        <Text>
         React Router is a multi-strategy router for React.
         There are three primary<br></br> ways, or “modes”, to use it in your app.
         Across the docs you’ll see these icons<br></br> indicating which mode the content is relevant to:
        </Text>

        <Text>1. Framework</Text>
        <Text>2. Data</Text>
        <Text>3. Declarative</Text>

         <Link href="https://reactrouter.com/start/modes#picking-a-mode">
          <Text
            style={{
              fontStyle: "italic",
              borderLeft: "4px solid #ccc",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
            Learn more about picking a mode
          </Text>
        </Link>

        <Text>When you choose framework as your mode, you can create a project using the command below:</Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`npx create-react-router@latest my-react-router-app`}
            language="ts"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
        Now change into the new directory and start the app
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`cd my-react-router-app
npm i
npm run dev`}
            language="tsx"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

           <Text>
            You can now open your browser to http://localhost:5173
        </Text>

         <Link href="https://reactrouter.com/start/framework/routing">
          <Text
            style={{
              fontStyle: "italic",
              borderLeft: "4px solid #ccc",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
           You can learn more about framework-mode
          </Text>
        </Link>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          About me
        </Text>
        <Text>
          Hey, my name is Ramu Narasinga. I study codebase architecture in large
          open-source projects.
        </Text>
        <Text>
          Email:{" "}
          <Link href="mailto:ramu@thinkthroo.com">
            ramu@thinkthroo.com
          </Link>
        </Text>

        <Section style={{ textAlign: "center", margin: "14px 0" }}>
          <Link href="https://app.thinkthroo.com/build-from-scratch">
            <Img
              src="https://miro.medium.com/v2/resize:fit:1050/0*cM8Z7-e0K184BJ2J.png"
              alt="post image"
              width="100%"
            />
          </Link>
        </Section>
        <Link href="https://app.thinkthroo.com/build-from-scratch">
          <Text
            style={{
              fontStyle: "italic",
              borderLeft: "4px solid #ccc",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
            Build Shadcn CLI from scratch.
          </Text>
        </Link>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          References:
        </Text>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>1.</span>
          <Link
            href="https://reactrouter.com/start/framework/installation"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
           https://reactrouter.com/start/framework/installation
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>2.</span>
          <Link
            href="https://github.com/Mail-0/Zero/blob/staging/apps/mail/package.json#L7"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
           https://github.com/Mail-0/Zero/blob/staging/apps/mail/package.json#L7
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>3.</span>
          <Link
            href="https://reactrouter.com/home#getting-started"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
           https://reactrouter.com/home#getting-started
          </Link>
        </div>

         <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>4.</span>
          <Link
            href="https://reactrouter.com/start/modes#picking-a-mode"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
           https://reactrouter.com/start/modes#picking-a-mode
          </Link>
        </div>

         <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>5.</span>
          <Link
            href="https://reactrouter.com/start/framework/routing"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
          https://reactrouter.com/start/framework/routing
          </Link>
        </div>

        <Hr style={{ margin: "20px 0" }} />

        <Text
          style={{
            fontSize: "14px",
            color: "#333",
            textAlign: "center",
            lineHeight: "1.6",
          }}
        >
          <Link href="https://preview.convertkit-mail2.com/unsubscribe">
            ​Unsubscribe
          </Link>{" "} | {" "} 
          <Link href="https://preview.convertkit-mail2.com/preferences">
            Update your profile
          </Link>{" "} | 113 Cherry St #92768, Seattle, WA 98104-2205{" "}
        </Text>
      </Container>
    </Html>
  );
}
