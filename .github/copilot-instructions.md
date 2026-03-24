# Workspace Instructions

## Code Generation Workflow

When the user asks to generate code or wants to choose an LLM model:

1. **Display the code generation prompt** - Show available LLM options (Claude Opus, Claude Sonnet, Claude Haiku, GPT-4)
2. **Collect requirements** - Ask for programming language, framework, and specific functionality
3. **Generate code** - Use the selected LLM model to generate the code
4. **Provide context** - Include explanations and usage examples

## Available Prompts

Users can access code generation via:
- Typing `/generate-code` in chat to see LLM options
- Asking "generate code" to trigger the prompt
- Requesting a specific LLM model by name

## LLM Model Selection

Default model: Claude Sonnet (balanced)

If user specifies a model preference, respect it:
- `claude-opus` - For complex, nuanced tasks
- `claude-sonnet` - For general-purpose use
- `claude-haiku` - For quick, simple tasks
- `gpt-4` - For OpenAI preference

## Code Quality

Always include:
- Clear comments explaining the code
- Error handling where appropriate
- Usage examples
- Links to relevant documentation if applicable