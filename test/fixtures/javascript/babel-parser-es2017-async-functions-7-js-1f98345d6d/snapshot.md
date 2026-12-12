## tokenizes: tokens

```
name[0,3] ([3,4] {[4,5] name[6,11] }[12,13] )[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,3] name="foo"
      arguments: ObjectExpression[4,13]
        properties: Property[6,11] shorthand kind="init"
          key: Identifier[6,11] name="async"
          value: Identifier[6,11] name="async"
```

## prints {"mode":"beautify"}: code

```
foo({ async: async });
```

## prints {"mode":"minify"}: code

```
foo({async:async});
```

## prints {"mode":"copy"}: code

```
foo({ async });

```
