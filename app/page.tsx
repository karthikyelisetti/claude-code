export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold">Hello World</h1>
      <section className="max-w-xl">
        <h2 className="mb-3 text-2xl font-semibold">Advantages of Claude Code</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>Runs directly in your terminal with access to your real codebase</li>
          <li>Edits files, runs commands, and executes multi-step tasks end-to-end</li>
          <li>Understands project context across many files, not just snippets</li>
          <li>Powered by Anthropic's most capable Claude models</li>
          <li>Extensible via hooks, slash commands, subagents, and MCP servers</li>
          <li>Works across CLI, desktop, web, and IDE integrations</li>
        </ul>
      </section>
    </div>
  );
}
