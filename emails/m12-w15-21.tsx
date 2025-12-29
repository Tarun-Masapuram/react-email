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
          fontFamily: '"Google Sans",Roboto,RobotoDraft,Helvetica,Arial,sans-serif',
          color: "#000",
          fontSize: "16px",
        }}
      >
        <Text
          style={{ fontSize: "32px", fontWeight: "bold", lineHeight: "1.4" }}
        >
          Testing in Umami codebase — Part 1.3
        </Text>

        {/* Author Info */}
        <Section
          style={{
            display: "flex",
            justifyContent: "flex-start",
            marginTop: "12px",
            fontSize: "16px",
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
              · Dec 18, 2025 · 2 min read ·{" "}
              <Link
                href="https://thinkthroo.com/blog/testing-in-umami-codebase-part-1-3"
                style={{ textDecoration: "underline", color: "#000" }}
              >
                View on thinkthroo
              </Link>
            </Text>
          </div>
        </Section>

        <Hr style={{ margin: "20px 0" }} />

        <Section
          style={{
            fontSize: "16px"
          }}
        >
          {/* Article Intro */}
          <Text style={{
            fontSize: "16px",
            margin: "16px 0",
          }}>

            Inspired by <Link
              href="https://github.com/alan2207/bulletproof-react/tree/master"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
              BulletProof React,
            </Link>{" "}
            I applied its codebase architecture concepts to the {" "}
            <Link
              href="https://github.com/umami-software/umami"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
              Umami codebase.
            </Link>
          </Text>
          

          <Text
            style={{
              fontSize: "16px",
              borderLeft: "4px solid #A9A9A9",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
            This article focuses only on the components structure in{' '}
            <Link
              href="https://github.com/umami-software/umami"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
              Umami codebase.
            </Link>
            .
          </Text>

          <Section style={{ textAlign: "center", margin: "14px 0" }}>
            <Img
              src="https://miro.medium.com/v2/resize:fit:1050/1*o9z4GtzE77WZqoFsCK0hOw.png"
              alt="post image"
              width="100%"
            />
          </Section>

           <Text
                      style={{ fontWeight: "bold", fontSize: "20px", marginTop: "20px" }}
                    >
                      Prerequisites
                    </Text>

           <Text style={{
            fontSize: "16px"
          }}>1. Testing in Umami codebase — Part 1.0</Text>

          <Text style={{
            fontSize: "16px"
          }}>2. Testing in Umami codebase — Part 1.1</Text>

          <Text style={{
            fontSize: "16px"
          }}>3. Testing in Umami codebase — Part 1.2</Text>


           <Text
  style={{
    fontSize: "16px",
  }}
>
  In part 1.1, we reviewed the website.cy.ts. It has the test cases for adding,
  editing and deleting a website. In this part 1.2, we reviewed the&nbsp;
  <Link
    href="https://github.com/umami-software/umami/blob/master/cypress/e2e/login.cy.ts"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "underline", color: "#007bff" }}
  >
    login.cy.ts
  </Link>
  &nbsp;test cases. In this part 1.3, we review the&nbsp;
  <Link
    href="https://github.com/umami-software/umami/blob/master/cypress/e2e/api-website.cy.ts"
    target="_blank"
    rel="noopener noreferrer"
    style={{ textDecoration: "underline", color: "#007bff" }}
  >
    api-website.cy.ts
  </Link>
  .
</Text>

           <Text style={{
            fontSize: "16px"
          }}>I found the following test cases defined in api-website.cy.ts</Text>

          <Text style={{
            fontSize: "16px"
          }}>1. Creates a website for user.</Text>

          <Text style={{
            fontSize: "16px"
          }}>2. Creates a website for team.</Text>

          <Text style={{
            fontSize: "16px"
          }}>3. Creates a website with a fixed ID.</Text>

          <Text style={{
            fontSize: "16px"
          }}>4. Returns all tracked websites.</Text>

          <Text style={{
            fontSize: "16px"
          }}>5. Gets a website by ID.</Text>

          <Text style={{
            fontSize: "16px"
          }}>6. Updates a website.</Text>

          <Text style={{
            fontSize: "16px"
          }}>7. Updates a website with only shareId.</Text>

          <Text style={{
            fontSize: "16px"
          }}>8. Resets a website by removing all data related to the website.</Text>

          <Text style={{
            fontSize: "16px"
          }}>9. Deletes a website.</Text>

          <Text style={{
            fontSize: "16px"
          }}>I would be more interested to learn about fixtures because I saw
           it some of the test cases and also review the pattern used to make API requests within a test case.</Text>

           <Text style={{
            fontSize: "16px"
          }}>Let’s choose a test case: #1, this demonstrates how a fixture is used.</Text>

          <Text
                      style={{ fontWeight: "bold", fontSize: "22px", marginTop: "20px" }}
                    >
                      What is a fixture in Cypress?
                    </Text>

                     <Text style={{
            fontSize: "16px"
          }}>Fixture loads a fixed set of data located in a file.</Text>

           <Text
                      style={{ fontWeight: "bold", fontSize: "18px", marginTop: "20px" }}
                    >
                      Syntax
                    </Text>

                    <section
            style={{
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              overflowX: "hidden",
              wordBreak: "break-word",
            }}
          >
            <CodeBlock
              code={`cy.fixture(filePath)
cy.fixture(filePath, encoding)
cy.fixture(filePath, options)
cy.fixture(filePath, encoding, options)
`}
              language="ts"
              fontFamily="'CommitMono', monospace"
              theme={dracula}
            />
          </section>

          <Text
                      style={{ fontWeight: "bold", fontSize: "18px", marginTop: "20px" }}
                    >
                      Usage
                    </Text>

                     <section
            style={{
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              overflowX: "hidden",
              wordBreak: "break-word",
            }}
          >
            <CodeBlock
              code={`cy.fixture('users').as('usersJson') // load data from users.json
cy.fixture('logo.png').then((logo) => {
  // load data from logo.png
})
`}
              language="ts"
              fontFamily="'CommitMono', monospace"
              theme={dracula}
            />
          </section>

          <Text
                      style={{
                        fontSize: "16px",
                        borderLeft: "4px solid #A9A9A9",
                        paddingLeft: "12px",
                        margin: "16px 0",
                      }}
                    >
                      Check out{' '}
                      <Link
                        href="https://docs.cypress.io/api/commands/fixture"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                        docs related to Fixtures.
                      </Link>
                      .
                    </Text>

                    <Text
                      style={{ fontWeight: "bold", fontSize: "22px", marginTop: "20px" }}
                    >
                      Creates a website for user
                    </Text>

                     <Text
                      style={{
                        fontSize: "16px",
                      }}
                    >
                     You will find the following code at{' '}
                      <Link
                        href="https://github.com/umami-software/umami/blob/master/cypress/e2e/api-website.cy.ts#L30C3-L48C6"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                        L30 in api-website.cy.ts.
                      </Link>
                      .
                    </Text>

<section
            style={{
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              overflowX: "hidden",
              wordBreak: "break-word",
            }}
          >
            <CodeBlock
              code={`it('Creates a website for user.', () => {
  cy.fixture('websites').then(data => {
    const websiteCreate = data.websiteCreate;
    cy.request({
      method: 'POST',
      url: '/api/websites',
      headers: {
        'Content-Type': 'application/json',
        Authorization: Cypress.env('authorization'),
      },
      body: websiteCreate,
    }).then(response => {
      websiteId = response.body.id;
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('name', 'Cypress Website');
      expect(response.body).to.have.property('domain', 'cypress.com');
    });
  });
});
`}
              language="ts"
              fontFamily="'CommitMono', monospace"
              theme={dracula}
            />
          </section>

           <Text
                      style={{
                        fontSize: "16px",
                      }}
                    >
                     I see the cy.fixture, this loads the websites json from the &nbsp;
                      <Link
                        href="https://github.com/umami-software/umami/blob/master/cypress/fixtures/websites.json"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                      fixtures/websites.json
                      </Link>
                      .
                    </Text>

                    <section
            style={{
              fontSize: "12px",
              whiteSpace: "pre-wrap",
              overflowX: "hidden",
              wordBreak: "break-word",
            }}
          >
            <CodeBlock
              code={`{
  "websiteCreate": {
    "name": "Cypress Website",
    "domain": "cypress.com"
  },
  "websiteUpdate": {
    "name": "Cypress Website Updated",
    "domain": "cypressupdated.com"
  }
}
`}
              language="ts"
              fontFamily="'CommitMono', monospace"
              theme={dracula}
            />
          </section>

          <Text style={{
            fontSize: "16px"
          }}>cy.request API is used to send a POST request to the backend. This fixture data is used as the payload.</Text>

          <Text
            style={{ fontWeight: "bold", fontSize: "22px", marginTop: "20px" }}
          >
            About me
          </Text>
          <Text style={{ fontSize: "16px" }}>
            Hey, my name is{" "}
            <a
              href="https://www.ramunarasinga.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "inherit", textDecoration: "underline" }}
            >
              Ramu Narasinga
            </a>. I study codebase architecture in large open-source projects.
          </Text>

          <Text style={{
            fontSize: "16px"
          }}>
            Email:{" "}
            <Link href="mailto:ramu@thinkthroo.com">
              ramu@thinkthroo.com
            </Link>
          </Text>

          <Text
            style={{
              fontStyle: "italic",
              borderLeft: "4px solid #ccc",
              paddingLeft: "12px",
              margin: "16px 0",
            }}
          >
            I spent 200+ hours analyzing Supabase, shadcn/ui, LobeChat. Found the patterns that separate AI slop from production code. Stop refactoring AI slop. Start with proven patterns. Check out production-grade projects at <Link
              href="https://thinkthroo.com/ "
              target="_blank"
              rel="noopener noreferrer"
            >thinkthroo.com</Link>.
          </Text>

          <Text
            style={{ fontWeight: "bold", fontSize: "22px", marginTop: "20px" }}
          >
            References:
          </Text>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>1.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/cypress/e2e/api-website.cy.ts"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
            https://github.com/umami-software/umami/blob/master/cypress/e2e/api-website.cy.ts
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>2.</span>
            <Link
              href="https://docs.cypress.io/api/commands/fixture"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
             https://docs.cypress.io/api/commands/fixture
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>3.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/cypress/fixtures/websites.json"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
            https://github.com/umami-software/umami/blob/master/cypress/fixtures/websites.json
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
              Unsubscribe
            </Link>{" "} | {" "}
            <Link href="https://preview.convertkit-mail2.com/preferences">
              Update your profile
            </Link>{" "} | 113 Cherry St #92768, Seattle, WA 98104-2205{" "}
          </Text>
        </Section>
      </Container>
    </Html>
  );
}