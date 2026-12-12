## tokenizes: tokens

```
([0,1] name[1,11]="async" ([12,13] )[13,14] )[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[1,14]
      callee: Identifier[1,11] name="async"
```

## prints {"mode":"beautify"}: code

```
async();
```

## prints {"mode":"copy"}: code

```
(\u0061sync ())

```
