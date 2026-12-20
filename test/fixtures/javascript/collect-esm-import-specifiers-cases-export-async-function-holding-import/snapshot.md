## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,23] ([23,24] )[24,25] {[26,27] name[28,33] import[34,40] ([40,41] string[41,46|42,45]="./a" )[46,47] ;[47,48] }[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: ExportNamedDeclaration[0,50]
    declaration: FunctionDeclaration[7,50] async
      id: Identifier[22,23] name="f"
      body: BlockStatement[26,50]
        body: ExpressionStatement[28,48]
          expression: AwaitExpression[28,47]
            argument: ImportExpression[34,47]
              source: Literal[41,46] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export async function f() {
  await import("./a");
}
```

## prints {"mode":"minify"}: code

```
export async function f(){await import("./a")}
```

## prints {"mode":"copy"}: code

```
export async function f() { await import("./a"); }
```
