import { DocumentType } from '@typegoose/typegoose'

// Typing for the mongoose-findorcreate plugin (typegoose 10+ dropped its own FindOrCreate class).
// Loose condition type like typegoose's was: callers pass e.g. a numeric chat id that mongoose casts to the string field
export abstract class FindOrCreate {
  declare static findOrCreate: <T extends FindOrCreate>(
    this: new (...args: unknown[]) => T,
    condition: Record<string, unknown>,
    createWith?: Partial<T>
  ) => Promise<{ created: boolean; doc: DocumentType<T> }>
}
