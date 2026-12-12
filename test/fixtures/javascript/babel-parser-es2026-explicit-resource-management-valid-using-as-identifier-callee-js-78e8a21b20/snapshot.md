## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] )[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,5] name="using"
      arguments: Identifier[7,8] name="x"
```

## prints {"mode":"beautify"}: code

```
using(x);
```

## prints {"mode":"copy"}: code

```
using (x);

```
