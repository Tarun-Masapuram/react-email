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
          style={{ fontSize: "28px", fontWeight: "bold", lineHeight: "1.4" }}
        >
          deno.json file in langchainjs source code.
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
                fontSize: "14px",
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
              · June 16, 2025 · 3 min read ·{" "}
              <Link
                href="https://thinkthroo.com/blog/deno-json-file-in-langchainjs-source-code"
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
          In this article, we will review deno.json file in langchainjs source
          code.
          <br></br> We will look at:
        </Text>
        <Text>• What is Deno?</Text>
        <Text>• deno.json file in langchainjs</Text>

        {/* <Section style={{ textAlign: "center", margin: "14px 0" }}>
          <Img
            src="https://miro.medium.com/v2/resize:fit:1050/1*62jZqCwpMV45Fg8uDxN9KQ.png"
            alt="post image"
            width="100%"
          />
        </Section> */}

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          What is Deno?
        </Text>
        <Text>
          Deno is the open-source javascript runtime for the modern web.
          <br></br>
        </Text>
        <Text>
          Built on web standards with zero-config TypeScript, unmatched
          security, and<br></br> a complete built-in toolchain.
        </Text>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          Stats
        </Text>
        <Text>1. 100k+ stars on github</Text>
        <Text>2. 400k+ active deno users</Text>
        <Text>3. 2M+ community modules</Text>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          Features
        </Text>
        <Text>
          1. TypeScript without the hassle: Write type-safe code without complex
          <br></br> build systems or external dependencies.
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`// Use .ts files with no compile step:
import type { Person } from "./types.ts";
import { Permissions } from "./permissions.ts";

// Author TypeScript with zero setup or configuration:
export interface User extends Person {
  id: number;
  permissions: Permissions[];
}`}
            language="ts"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
          2. Native support for JSX and TSX: Write code that generates HTML
          using<br></br> modern JSX and TSX syntax.
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`/** @jsx jsx */
import { Hono } from "$hono/mod.ts";
import { jsx } from "$hono/middleware.ts";

const app = new Hono();

app.get("/", (c) => {
  return c.html(
    <html>
      <body>
        <h1>Hello, world!</h1>
      </body>
    </html>
  );
});`}
            language="tsx"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
          3. Bleeding edge ECMAScript features: Write the JavaScript of
          tomorrow,<br></br> today! ESNext features like the Temporal API land
          in Deno first.
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`const time: Temporal.PlainTime = Temporal.PlainTime.from({
  hour: 19,
  minute: 39,
  second: 9,
  millisecond: 68,
  microsecond: 346,
  nanosecond: 205,
});

console.log(time.second); // => 9
console.log(time.toString()); // => "19:39:09.068346205"`}
            language="ts"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
          <Link
            href="https://deno.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more about Deno.
          </Link>
        </Text>

        <Text
          style={{ fontWeight: "bold", fontSize: "16px", marginTop: "20px" }}
        >
          deno.json file in langchainjs
        </Text>
        <Text>
          <Link
            href="https://github.com/langchain-ai/langchainjs/blob/main/deno.json"
            target="_blank"
            rel="noopener noreferrer"
          >
            In langchainjs/deno.js, you will find this below code
          </Link>
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`{
  "imports": {
    "langchain/": "npm:/langchain@0.3.2/",
    "@langchain/anthropic": "npm:@langchain/anthropic@0.3.0",
    "@langchain/cloudflare": "npm:@langchain/cloudflare@0.1.0",
    "@langchain/community/": "npm:/@langchain/community@0.3.0/",
    "@langchain/openai": "npm:@langchain/openai@0.3.0",
    "@langchain/cohere": "npm:@langchain/cohere@0.3.0",
    "@langchain/textsplitters": "npm:@langchain/textsplitters@0.1.0",
    "@langchain/google-vertexai-web": "npm:@langchain/google-vertexai-web@0.1.0",
    "@langchain/mistralai": "npm:@langchain/mistralai@0.1.0",
    "@langchain/core/": "npm:/@langchain/core@0.3.1/",
    "@langchain/pinecone": "npm:@langchain/pinecone@0.1.0",
    "@langchain/google-common": "npm:@langchain/google-common@0.1.0",
    "@langchain/langgraph": "npm:/@langchain/langgraph@0.2.3",
    "@langchain/langgraph/": "npm:/@langchain/langgraph@0.2.3/",
    "@faker-js/faker": "npm:@faker-js/faker",
    "@microsoft/fetch-event-source": "npm:@microsoft/fetch-event-source",
    "@pinecone-database/pinecone": "npm:@pinecone-database/pinecone",
    "cheerio": "npm:cheerio",
    "chromadb": "npm:/chromadb",
    "dotenv/": "npm:/dotenv/",
    "zod": "npm:/zod",
    "zod-to-json-schema": "npm:/zod-to-json-schema",
    "node-llama-cpp": "npm:/node-llama-cpp",
    "pdf-parse": "npm:/pdf-parse",
    "peggy": "npm:/peggy",
    "readline": "https://deno.land/x/readline@v1.1.0/mod.ts",
    "uuid": "npm:/uuid",
    "youtubei.js": "npm:/youtubei.js",
    "neo4j-driver": "npm:/neo4j-driver",
    "axios": "npm:/axios",
    "@mendable/firecrawl-js": "npm:/@mendable/firecrawl-js",
    "@aws-crypto/sha256-js": "npm:/@aws-crypto/sha256-js",
    "@aws-sdk/credential-provider-node": "npm:/@aws-sdk/credential-provider-node",
    "@smithy/protocol-http": "npm:/@smithy/protocol-http",
    "@smithy/signature-v4": "npm:/@smithy/signature-v4",
    "@smithy/eventstream-codec": "npm:/@smithy/eventstream-codec",
    "@smithy/util-utf8": "npm:/@smithy/util-utf8",
    "@aws-sdk/types": "npm:/@aws-sdk/types"
  }
}`}
            language="json"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>
          <Link href="https://docs.deno.com/runtime/fundamentals/configuration/">
            Let’s learn more about this deno.js file. In deno.js and
            package.json section<br></br> in deno documentation, there is
            information provided about this file.
          </Link>
        </Text>

        <Text>
          You can configure Deno using a deno.json file. This file can be used
          to<br></br> configure the TypeScript compiler, linter, formatter, and
          other Deno tools.
        </Text>

        <Text>
          The configuration file supports .json and .jsonc extensions.
        </Text>

        <Text>
          Deno will automatically detect a deno.json or deno.jsonc configuration
          file<br></br>
          if it's in your current working directory or parent directories.
          <br></br>
          The --config flag can be used to specify a different configuration
          file.
        </Text>

        <Text
          style={{ fontWeight: "bold", fontSize: "14px", marginTop: "20px" }}
        >
          Dependencies
        </Text>
        <Text>
          The "imports" field in your deno.json allows you to specify
          dependencies<br></br> used in your project. You can use it to map bare
          specifiers to URLs or file<br></br> paths making it easier to manage
          dependencies and module resolution in<br></br> your applications.
        </Text>

        <Text>
          For example, if you want to use the assert module from the standard
          library<br></br> in your project, you could use this import map:
        </Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`{
  "imports": {
    "@std/assert": "jsr:@std/assert@^1.0.0",
    "chalk": "npm:chalk@5"
  }
}`}
            language="json"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

        <Text>Then your script can use the bare specifier std/assert:</Text>

        <div style={{ wordBreak: "break-word", fontSize: "12px" }}>
          <CodeBlock
            code={`import { assertEquals } from "@std/assert";
          import chalk from "chalk";
          
          assertEquals(1, 2);
          console.log(chalk.yellow("Hello world"))`}
            language="json"
            fontFamily="'CommitMono', monospace"
            theme={dracula}
          />
        </div>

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
            href="https://github.com/langchain-ai/langchainjs/blob/main/deno.json"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            https://github.com/langchain-ai/langchainjs/blob/main/deno.json
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>2.</span>
          <Link
            href="https://docs.deno.com/runtime/fundamentals/configuration/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            https://docs.deno.com/runtime/fundamentals/configuration/
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>3.</span>
          <Link
            href="https://deno.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            https://deno.com/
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
