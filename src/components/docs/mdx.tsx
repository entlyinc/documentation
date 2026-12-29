import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { LightbulbIcon } from "@phosphor-icons/react/dist/ssr/Lightbulb";
import { ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr/ShieldCheck";
import { TerminalWindowIcon } from "@phosphor-icons/react/dist/ssr/TerminalWindow";
import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock";
import { Tabs as NativeTabs, Tab } from "fumadocs-ui/components/tabs";
import defaultComponents from "fumadocs-ui/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentProps, ReactNode } from "react";

const calloutTypes = {
  info: InfoIcon,
  tip: LightbulbIcon,
  warn: WarningIcon,
  error: WarningCircleIcon,
  security: ShieldCheckIcon,
};

function Callout({
  title,
  type = "info",
  children,
}: {
  title?: string;
  type?: keyof typeof calloutTypes;
  children: ReactNode;
}) {
  const Icon = calloutTypes[type];
  return (
    <aside className="docs-callout" data-tone={type}>
      <Icon aria-hidden />
      <div>
        {title && <p className="docs-callout-title">{title}</p>}
        <div>{children}</div>
      </div>
    </aside>
  );
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="editorial-steps">{children}</ol>;
}

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="editorial-step">
      <strong className="editorial-step-title">{title}</strong>
      {children}
    </li>
  );
}

function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="flow-steps" aria-label="Etapas do fluxo">
      {steps.map((step, index) => (
        <li key={step}>
          {index > 0 && <ArrowRightIcon aria-hidden />}
          {step}
        </li>
      ))}
    </ol>
  );
}

function Screenshot({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <figure className="editorial-figure">
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </a>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function Tabs(props: ComponentProps<typeof NativeTabs>) {
  return <NativeTabs {...props} className="editorial-tabs" />;
}

const languages: Record<string, string> = {
  bash: "Shell",
  sh: "Shell",
  ts: "TypeScript",
  js: "JavaScript",
  json: "JSON",
  python: "Python",
  py: "Python",
};

function Code({
  children,
  ...props
}: ComponentProps<"pre"> & { "data-language"?: string }) {
  const lang = props["data-language"];
  const language = lang ? (languages[lang] ?? lang) : undefined;
  return (
    <CodeBlock
      {...props}
      className="docs-code"
      title={
        props.title && language ? (
          <>
            {props.title}
            <span className="code-language">{language}</span>
          </>
        ) : (
          (props.title ?? language ?? "Código")
        )
      }
      icon={<TerminalWindowIcon aria-hidden />}
    >
      <Pre>{children}</Pre>
    </CodeBlock>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultComponents,
    pre: Code,
    Callout,
    Steps,
    Step,
    Flow,
    Screenshot,
    Tabs,
    Tab,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
