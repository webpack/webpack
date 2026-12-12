## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,10] </>/<=/>=[10,11] name[11,12] </>/<=/>=[12,13] [[13,14] name[14,15] ][15,16] ;[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[9,17]
    expression: BinaryExpression[9,16] operator=">"
      left: BinaryExpression[9,12] operator="<"
        left: Identifier[9,10] name="f"
        right: Identifier[11,12] name="T"
      right: ArrayExpression[13,16]
        elements: Identifier[14,15] name="e"
```

## prints {"mode":"beautify"}: code

```
f < T > [e];
```

## prints {"mode":"minify"}: code

```
f<T>[e];
```

## prints {"mode":"copy"}: code

```
// @flow
f<T>[e];

```
