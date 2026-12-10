## tokenizes: tokens

```
name[0,6] .[6,7] name[7,14] ([14,15] [[15,16] name[16,17] ([17,18] )[18,19] ][19,20] )[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,14]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,14] name="entries"
      arguments: ArrayExpression[15,20]
        elements: CallExpression[16,19]
          callee: Identifier[16,17] name="f"
```

## prints {"mode":"beautify"}: code

```
Object.entries([ f() ]);
```

## prints {"mode":"minify"}: code

```
Object.entries([f()]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.entries([f()]);
```
