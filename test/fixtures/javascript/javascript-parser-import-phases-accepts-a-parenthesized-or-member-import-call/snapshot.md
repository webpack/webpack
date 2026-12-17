## tokenizes: tokens

```
new[0,3] ([4,5] import[5,11] .[11,12] name[12,17] ([17,18] string[18,21|19,20]="x" )[21,22] )[22,23] .[23,24] name[24,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: NewExpression[0,28]
      callee: MemberExpression[4,28]
        object: ImportExpression[5,22] phase="defer"
          source: Literal[18,21] value="x" raw="\"x\""
        property: Identifier[24,28] name="prop"
```

## prints {"mode":"beautify"}: code

```
new (import.defer("x").prop)();
```

## prints {"mode":"minify"}: code

```
new(import.defer("x").prop);
```

## prints {"mode":"copy"}: code

```
new (import.defer("x")).prop;
```
