import { type Result } from "shared";
import { z } from "zod";

export type QueuedMessage = {
  id: string;
  text: string;
  createdAt: number;
};

export type FrontendError = {
  message: string;
  detail?: string;
};

const frontendErrorSchema = z.object({
  message: z.string(),
  detail: z.string().optional(),
});

export type MessageOnly = { message: string };
export type WithMessage<T> = T & MessageOnly;

const messageSchema = z.object({ message: z.string() });

type ResultSchema<T extends z.ZodTypeAny> = z.ZodDiscriminatedUnion<
  [
    z.ZodObject<{ kind: z.ZodLiteral<"Ok">; value: T }>,
    z.ZodObject<{ kind: z.ZodLiteral<"Error">; error: typeof frontendErrorSchema }>,
  ]
>;

const resultSchema = <T extends z.ZodTypeAny>(valueSchema: T): ResultSchema<T> =>
  z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("Ok"), value: valueSchema }),
    z.object({ kind: z.literal("Error"), error: frontendErrorSchema }),
  ]);

export type ToolResult<TValue = undefined> = Result<
  TValue extends undefined ? MessageOnly : WithMessage<TValue>,
  FrontendError
>;

function toolResultSchema(): ResultSchema<typeof messageSchema>;
function toolResultSchema<T extends z.ZodTypeAny>(
  valueSchema: T
): ResultSchema<z.ZodIntersection<T, typeof messageSchema>>;
function toolResultSchema(valueSchema?: z.ZodTypeAny) {
  return resultSchema(valueSchema ? valueSchema.and(messageSchema) : messageSchema);
}

export const ToolResult = {
  schema: toolResultSchema,
  ok: <TValue = undefined>(
    value: TValue extends undefined ? MessageOnly : WithMessage<TValue>
  ): ToolResult<TValue> => ({
    kind: "Ok",
    value,
  }),
  err: <TValue = never>(message: string, detail?: string): ToolResult<TValue> => ({
    kind: "Error",
    error: { message, detail },
  }),
};

type MessagePart = { text: string; muted?: boolean };
export type MessageResult = MessagePart[];

export type ToolDisplayContext<TInput, TOutput> = {
  input: TInput | undefined;
  output: TOutput | undefined;
};

export type ToolDisplay<TInput, TOutput = undefined> = {
  streaming: (context: ToolDisplayContext<TInput, TOutput>) => MessageResult;
  success: (context: ToolDisplayContext<TInput, TOutput>) => MessageResult;
  error: (context: ToolDisplayContext<TInput, TOutput>) => string;
};
