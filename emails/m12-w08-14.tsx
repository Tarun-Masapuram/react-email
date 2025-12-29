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
          State management in Umami codebase — Part 1.1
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
              · Dec 09, 2025 · 5 min read ·{" "}
              <Link
                href="https://thinkthroo.com/blog/state-management-in-umami-codebase-part-1-1"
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

           <Text
                      style={{ fontWeight: "bold", fontSize: "20px", marginTop: "20px" }}
                    >
                      Prerequisites
                    </Text>

           <Text style={{
            fontSize: "16px"
          }}>1. State management in Umami codebase — Part 1.0</Text>

          <Text
                      style={{ fontWeight: "bold", fontSize: "20px", marginTop: "20px" }}
                    >
                      Approach
                    </Text>

           <Text style={{
            fontSize: "16px"
          }}>The approach we take is simple:</Text>

           <Text
                      style={{
                        fontSize: "16px",
                      }}
                    >
                     1. Pick a route, for example, &nbsp;
                      <Link
                        href="https://cloud.umami.is/login"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                      https://cloud.umami.is/analytics/us/websites
                      </Link>
                      .
                    </Text>

          <Text style={{
            fontSize: "16px"
          }}>2. Locate this route in Umami codebase.</Text>

          <Text style={{
            fontSize: "16px"
          }}>3. Review how the state is managed.</Text>

          <Text style={{
            fontSize: "16px"
          }}>4. We repeat this process for 3+ pages to establish a common pattern, see if there’s any exceptions.</Text>

           <Text style={{
            fontSize: "16px"
          }}>In this part 1.1, we review the websites route and see what library is used to manage state, here it is the list of websites. We will find out what libraries Umami uses, how the files are structured, how the data flows to manage its state.</Text>

          <Text style={{
            fontSize: "16px"
          }}>I reviewed the `/websites` route and found that the following files give us a clear picture about state management.</Text>

           <Text
                      style={{
                        fontSize: "18px",
                      }}
                    >
                     1.&nbsp;
                      <Link
                        href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesDataTable.tsx"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                     WebsitesDataTable.tsx
                      </Link>
                    </Text>

                    <Text
                      style={{
                        fontSize: "18px",
                      }}
                    >
                      2.&nbsp;
                      <Link
                        href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesTable.tsx"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                     WebsitesTable.tsx
                      </Link>
                    </Text>
        

          <Section style={{ textAlign: "center", margin: "14px 0" }}>
            <Img
              src="https://miro.medium.com/v2/resize:fit:1050/1*OzKR2X7zsNp1LkECPpUsOg.png"
              alt="post image"
              width="100%"
            />
          </Section>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
            We will first review the code and then the underlying pattern. When you visit /websites on Umami, you see list of websites.
          </Text>

          <Section style={{ textAlign: "center", margin: "14px 0" }}>
            <Img
              src="https://miro.medium.com/v2/resize:fit:1050/1*7ZY689Z_2gRqlVE67A7AGA.png"
              alt="post image"
              width="100%"
            />
          </Section>

           <Text
            style={{
              fontSize: "16px",
            }}
          >
          Our goal is to find out how this list of websites is stored. Is there a component state or application state or server cache state? let’s see.
          </Text>

          <Text
            style={{ fontWeight: "bold", fontSize: "22px", marginTop: "22px" }}
          >
            WebsitesDataTable.tsx
          </Text>

           <Text
                      style={{
                        fontSize: "16px",
                      }}
                    >
                      You will find the following code in&nbsp;
                      <Link
                        href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesDataTable.tsx#L22"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                    WebsitesDataTable.tsx
                      </Link>
                    </Text>

                    <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
                    <CodeBlock
                      code={`...
export function WebsitesDataTable({
  userId,
  teamId,
  allowEdit = true,
  allowView = true,
  showActions = true,
}: {
  userId?: string;
  teamId?: string;
  allowEdit?: boolean;
  allowView?: boolean;
  showActions?: boolean;
}) {
  const { user } = useLoginQuery();
  const queryResult = useUserWebsitesQuery({ 
    userId: userId || user?.id, teamId 
  });
... `}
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
           Here the queryResults is assigned the data fetched from the server. More info about useUserWebsitesQuery can be found in the API layer series.
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
           And this queryResult is fed to the DataGrid and WebsiteTable components as shown below:
          </Text>

          <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
                    <CodeBlock
                      code={`...
return (
    <DataGrid query={queryResult} allowSearch allowPaging>
      {({ data }) => (
        <WebsitesTable
          data={data}
          showActions={showActions}
          allowEdit={allowEdit}
          allowView={allowView}
          renderLink={renderLink}
        />
      )}
    </DataGrid>
... `}
      language="ts"
      fontFamily="'CommitMono', monospace"
      theme={dracula}
              />
                  </section>

                   <Text
            style={{ fontWeight: "bold", fontSize: "22px", marginTop: "22px" }}
          >
           WebsitesTable
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
           You will find the following code in&nbsp; <Link
              href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesTable.tsx"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            > WebsitesTable.
            </Link>
            .
          </Text>

           <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
  <CodeBlock
    language="ts"
    fontFamily="'CommitMono', monospace"
    theme={dracula}
    code={`import { DataColumn, DataTable, type DataTableProps, Icon } from '@umami/react-zen';
import type { ReactNode } from 'react';
import { LinkButton } from '@/components/common/LinkButton';
import { useMessages, useNavigation } from '@/components/hooks';
import { SquarePen } from '@/components/icons';

export interface WebsitesTableProps extends DataTableProps {
  showActions?: boolean;
  allowEdit?: boolean;
  allowView?: boolean;
  renderLink?: (row: any) => ReactNode;
}

export function WebsitesTable({ showActions, renderLink, ...props }: WebsitesTableProps) {
  const { formatMessage, labels } = useMessages();
  const { renderUrl } = useNavigation();

  return (
    <DataTable {...props}>
      <DataColumn id="name" label={formatMessage(labels.name)}>
        {renderLink}
      </DataColumn>

      <DataColumn id="domain" label={formatMessage(labels.domain)} />

      {showActions && (
        <DataColumn id="action" label=" " align="end">
          {(row: any) => {
            const websiteId = row.id;

            return (
              <LinkButton
                href={renderUrl(\`/websites/\${websiteId}/settings\`)}
                variant="quiet"
              >
                <Icon>
                  <SquarePen />
                </Icon>
              </LinkButton>
            );
          }}
        </DataColumn>
      )}
    </DataTable>
  );
}`}
  />
</section>
          
          <Text
            style={{
              fontSize: "16px",
            }}
          >
          This just renders the data passed via props.
          </Text>

           <Text
            style={{ fontWeight: "bold", fontSize: "18px", marginTop: "22px" }}
          >
           Strategy used
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >We did not see any references to useState or libraries like Zustand, instead we saw &nbsp;
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/components/hooks/queries/useUserWebsitesQuery.ts#L6"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            >
           useUserWebsitesQuery.ts
            </Link> and this useUserWebsitesQuery.ts is defined as shown below:
          </Text>

          <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
  <CodeBlock
    language="ts"
    fontFamily="'CommitMono', monospace"
    theme={dracula}
    code={`import type { ReactQueryOptions } from '@/lib/types';
import { useApi } from '../useApi';
import { useModified } from '../useModified';
import { usePagedQuery } from '../usePagedQuery';

export function useUserWebsitesQuery(
  { userId, teamId }: { userId?: string; teamId?: string },
  params?: Record<string, any>,
  options?: ReactQueryOptions,
) {
  const { get } = useApi();
  const { modified } = useModified('websites');

  return usePagedQuery({
    queryKey: ['websites', { userId, teamId, modified, ...params }],
    queryFn: pageParams => {
      return get(
        teamId
          ? \`/teams/\${teamId}/websites\`
          : userId
            ? \`/users/\${userId}/websites\`
            : '/me/websites',
        {
          ...pageParams,
          ...params,
        },
      );
    },
    ...options,
  });
}`}
  />
</section>

 <Text
            style={{
              fontSize: "16px",
            }}
          >
          This returns usePagedQuery and this is defined as shown below
          </Text>

           <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
  <CodeBlock
    language="ts"
    fontFamily="'CommitMono', monospace"
    theme={dracula}
    code={`import type { UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { PageResult } from '@/lib/types';
import { useApi } from './useApi';
import { useNavigation } from './useNavigation';

export function usePagedQuery<TData = any, TError = Error>({
  queryKey,
  queryFn,
  ...options
}: Omit<
  UseQueryOptions<PageResult<TData>, TError, PageResult<TData>, readonly unknown[]>,
  'queryFn' | 'queryKey'
> & {
  queryKey: readonly unknown[];
  queryFn: (params?: object) => Promise<PageResult<TData>> | PageResult<TData>;
}): UseQueryResult<PageResult<TData>, TError> {
  const {
    query: { page, search },
  } = useNavigation();
  const { useQuery } = useApi();

  return useQuery<PageResult<TData>, TError>({
    queryKey: [...queryKey, page, search] as const,
    queryFn: () => queryFn({ page, search }),
    ...options,
  });
}`}
  />
</section>

<Text
            style={{ fontWeight: "bold", fontSize: "18px", marginTop: "22px" }}
          >
           Cache strategy
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
          We finally see a reference to Tanstack React Query as the import shown below:
          </Text>

          <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
  <CodeBlock
    language="ts"
    fontFamily="'CommitMono', monospace"
    theme={dracula}
    code={`import type { UseQueryOptions, UseQueryResult } from '@tanstack/react-query';`}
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
                      Learn more about{' '}
                      <Link
                        href="https://tanstack.com/query/latest/docs/framework/react/reference/useQuery"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: "underline", color: "#007bff" }}
                      >
                        useQuery
                      </Link>
                      .
                    </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
           There are no additional options passed and this is using React Query’s default client-side cache. 
          </Text>

          <Text
            style={{ fontWeight: "bold", fontSize: "18px", marginTop: "22px" }}
          >
           Default React Query Behavior:
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
          1. staleTime: 0ms (data immediately considered stale)
          </Text>

           <Text
            style={{
              fontSize: "16px",
            }}
          >
          2. cacheTime/gcTime: 5 minutes (cached data kept for 5 minutes)
          </Text>

           <Text
            style={{
              fontSize: "16px",
            }}
          >
          3. refetchOnWindowFocus: true
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
          4. refetchOnMount: true if data is stale
          </Text>

           <Text
            style={{ fontWeight: "bold", fontSize: "18px", marginTop: "22px" }}
          >
           Cache Invalidation Strategy:
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
         Notice the useModified hook in useUserWebsitesQuery:
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
         The modified timestamp is included in the queryKey. When websites data changes, modified updates, creating a new cache key, effectively invalidating the old cache.
          </Text>

          <Text
            style={{ fontWeight: "bold", fontSize: "18px", marginTop: "22px" }}
          >
           useModified
          </Text>

          <Text
            style={{
              fontSize: "16px",
            }}
          >
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/components/hooks/useModified.ts"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", color: "#007bff" }}
            > useModified
            </Link> is defined as shown below:
          </Text>

          <section style={{ wordBreak: "break-word", fontSize: "12px" }}>
  <CodeBlock
    language="ts"
    fontFamily="'CommitMono', monospace"
    theme={dracula}
    code={`import { create } from 'zustand';

const store = create(() => ({}));

export function touch(key: string) {
  store.setState({ [key]: Date.now() });
}

export function useModified(key?: string) {
  const modified = store(state => state?.[key]);

  return { modified, touch };
}`}
  />
</section>

          <Text style={{
                      fontSize:"16px"
                    }}>
                     • When touch('websites') is called, it updates the Zustand state
                    </Text>

                    <Text style={{
                      fontSize:"16px"
                    }}>
                     • The useModified('websites') hook subscribes to that state
                    </Text>

                    <Text style={{
                      fontSize:"16px"
                    }}>
                     • When the state changes, modified gets a new timestamp
                    </Text>

                    <Text style={{ fontSize: "16px" }}>
  {'• '}React Query sees the  queryKey has changed:
  {' '}['websites', modified: OLD_TIME] → ['websites', modified: NEW_TIME]
</Text>


                    <Text style={{
                      fontSize:"16px"
                    }}>
                     • React Query treats this as a completely different query and refetches
                    </Text>

          <Text style={{
            fontSize: "16px"
          }}>This way you dont need to import queryClient.invalidateQueries() everywhere.</Text>

           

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
              href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesDataTable.tsx"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
            umami/src/app/(main)/websites/WebsitesDataTable.tsx
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>2.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/components/hooks/queries/useUserWebsitesQuery.ts#L6"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
             umami/src/components/hooks/queries/useUserWebsitesQuery.ts#L6
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>3.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/WebsitesTable.tsx"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
             umami/src/app/(main)/websites/WebsitesTable.tsx
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>4.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/components/hooks/usePagedQuery.ts#L6"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
            umami/src/components/hooks/usePagedQuery.ts#L6
            </Link>
          </div>

           <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>5.</span>
            <Link
              href="https://tanstack.com/query/latest/docs/framework/react/reference/useQuery"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
             https://tanstack.com/query/latest/docs/framework/react/reference/useQuery
            </Link>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>6.</span>
            <Link
              href="https://github.com/umami-software/umami/blob/master/src/app/(main)/websites/%5BwebsiteId%5D/settings/WebsiteData.tsx#L40"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
             umami/src/app/(main)/websites/%5BwebsiteId%5D/settings/WebsiteData.tsx#L40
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