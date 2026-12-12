## tokenizes: tokens

```
comment[0,9|2,9|0,2]// name[10,14] ([14,15] )[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[10,16]
    expression: CallExpression[10,16]
      callee: Identifier[10,14] name="haha"
```

## prints {"mode":"beautify"}: code

```
haha();
```

## prints {"mode":"copy"}: code

```
// hi lol
haha()

```
