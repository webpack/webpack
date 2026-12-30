type LongUnion = "aaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbb" | "ccccccccccccccccccccc" | "ddddddddd";
type Shapes = { kind: "circle"; radius: number; center: Point } | { kind: "square"; side: number; at: Point };
type Mixed = Base & { first: string; second: number } & AnotherVeryLongInterfaceName & YetAnotherOneOfThem;
type Names = FirstVeryLongInterfaceName & SecondVeryLongInterfaceName & ThirdVeryLongInterfaceName;
type Kind<T> = T extends string ? "string" : T extends number ? "number" : T extends boolean ? "boolean" : never;
type One<T> = T extends ReadonlyArray<infer ElementType> ? ProcessedElement<ElementType> : NotAnArrayAtAll<T>;
type Handler = (request: IncomingMessage, response: ServerResponse, next: (error?: Error) => void) => void;
type Tuple = [firstElement: string, secondElement: number, thirdElement: boolean, ...others: unknown[]];
type Mapped<T> = { readonly [Key in keyof T as `get${Capitalize<Key & string>}`]?: () => Promise<T[Key]> };
type Nullable = { first: string; second: number; third: boolean; fourth: string; fifth: string } | null;
type Generic = SomeGenericType<FirstTypeArgument, SecondTypeArgument, ThirdTypeArgument, FourthTypeArgument>;
type WithDefaults<FirstParameter extends object = {}, SecondParameter = string, ThirdParameter = number> = never;
interface Service<TInput, TOutput> extends BaseService<TInput>, Disposable, EventEmitter<ServiceEvents>, Other {
  run(input: TInput, options?: { signal?: AbortSignal; timeout?: number; retries?: number }): Promise<TOutput>;

  readonly name: string;
  on(event: "a" | "b" | "c", listener: (payload: PayloadOf<"a" | "b" | "c">) => void | Promise<void>): this;
  new (value: string): Service<TInput, TOutput>;
  [key: string]: unknown;
}
class Repository<TEntity extends Entity> extends BaseRepository<TEntity> implements Reader<TEntity>, Writer<TEntity> {
  constructor(private readonly connection: Connection, public name: string) {
    super();
  }
  find(where: Partial<TEntity>, options: FindOptions<TEntity> = {}, transaction?: Transaction): Promise<TEntity[]> {
    return this.query(where as Where, options!);
  }
}
class Small extends Base implements A {}
function component({ title, children, onClick }: { title: string; children?: ReactNode; onClick: () => void }) {
  return title;
}
function long(first: string, second: Map<string, number>, third: ReadonlyArray<string>, fourth = 1): asserts first {}
let value: "aaaaaaaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb" | "cccccccccccccccccccccc" = "a" as never;
const map: Map<string, { count: number; label: string }> = new Map<string, { count: number; label: string }>();
declare module "a" {
  export type B = string;

  function overload(a: string): void;
  function overload(a: number): void;
}
enum Color { Red = "red", Green = "green" }
type Read = Array<"aaaaaaaaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbbbb" | "ccccccccccccccccccccccc">;
type Parted = ("aaaaaaaaaaaaaaaaaaaaaaaaa" | "bbbbbbbbbbbbbbbbbbbbbbbbb" | "ccccccccccccccccccccccc")[];
type Spread = Base & { first: string; second: number; third: boolean } & { fourth: string; fifth: number } & Other;
type Broken = {
  a: string
  [Key: string]: string
};
type BrokenMap<T> = {
  -readonly [Key in keyof T]-?: T[Key]
};
type Added<T> = { +readonly [Key in keyof T]+?: T[Key] };
type Calls = Array<<T>(value: T) => T>;
let query: typeof make< <T>(value: T) => T>;
let compared = (a < b) > (c, d), listed = f(a < b, c > (d, e)), both = [a < b, c > (d)];
let own: (intrinsic);
type Own = (intrinsic);
type Tested<T> = T extends ((value: T) => infer Result extends string) ? Result : never;
type Guard<T> = T extends ((value: T) => value is infer Result extends string) ? Result : never;
new (makeAVeryLongConstructorName(firstVeryLongArgument, secondVeryLongArgument, third))<string>();
(function (this: Window, firstVeryLongParameter: string, secondVeryLongParameter: number, third: number) { return 1; })();
((firstVeryLongParameter: string, secondVeryLongParameter: number, thirdLongParameter: number) => ({ a: 1 }))();
let pattern = /a/ as unknown, kept = !(make<string>);
