## tokenizes: tokens

```
export[0,6] name[7,12] function[13,21] name[22,23] ([23,24] )[24,25] {[25,26] name[27,32] ([33,34] num[34,35] **[36,38] num[39,40] )[40,41] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExportNamedDeclaration[0,43]
    declaration: FunctionDeclaration[7,43] async
      id: Identifier[22,23] name="f"
      body: BlockStatement[25,43]
        body: ExpressionStatement[27,41]
          expression: AwaitExpression[27,41]
            argument: BinaryExpression[34,40] operator="**"
              left: Literal[34,35] value=4 raw="4"
              right: Literal[39,40] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
export async function f() {
  await (4 ** 2);
}
```

## prints {"mode":"minify"}: code

```
export async function f(){await(4**2)}
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export async function f(){await 16}
```

## prints {"mode":"copy"}: code

```
export async function f(){ await (4 ** 2) }
```
