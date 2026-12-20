## tokenizes: tokens

```
num[0,4]=123 .[4,5] name[5,13] ([13,14] num[14,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,17]
      callee: MemberExpression[0,13]
        object: Literal[0,4] value=123 raw="123."
        property: Identifier[5,13] name="toString"
      arguments: Literal[14,16] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
123..toString(10);
```

## prints {"mode":"copy"}: code

```
123..toString(10)
```
