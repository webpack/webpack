## blanks: errors

```
error[27,35]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,44] sourceType="module"
  body: ClassDeclaration[0,43]
    id: Identifier[6,11] name="Point"
    body: ClassBody[12,43]
      body: MethodDefinition[15,41] kind="constructor"
        key: Identifier[15,26] name="constructor"
        value: FunctionExpression[26,41]
          params: TSParameterProperty[27,37] readonly
            parameter: Identifier[36,37] name="x"
          body: BlockStatement[39,41]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
class Point {
  constructor(readonly x) {}
}
```

## prints {"typescript":true,"mode":"minify"}: code

```
class Point{constructor(readonly x){}}
```
