## tokenizes: tokens

```
export[0,6] default[7,14] name[15,20] ([21,22] )[22,23] =>[24,26] name[27,32] name[33,36] ([36,37] )[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExportDefaultDeclaration[0,38]
    declaration: ArrowFunctionExpression[15,38] expression async
      body: AwaitExpression[27,38]
        argument: CallExpression[33,38]
          callee: Identifier[33,36] name="foo"
```

## prints {"mode":"beautify"}: code

```
export default async () => await foo();
```

## prints {"mode":"minify"}: code

```
export default async()=>await foo();
```

## prints {"mode":"copy"}: code

```
export default async () => await foo()

```
