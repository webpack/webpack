## tokenizes: tokens

```
name[0,2] ([2,3] name[3,4] </>/<=/>=[5,6] name[7,8] ,[8,9] name[10,11] </>/<=/>=[12,14] name[15,16] )[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: CallExpression[0,17]
      callee: Identifier[0,2] name="fn"
      arguments[0]: BinaryExpression[3,8] operator="<"
        left: Identifier[3,4] name="x"
        right: Identifier[7,8] name="y"
      arguments[1]: BinaryExpression[10,16] operator=">="
        left: Identifier[10,11] name="x"
        right: Identifier[15,16] name="y"
```

## prints {"mode":"beautify"}: code

```
fn(x < y, x >= y);
```

## prints {"mode":"minify"}: code

```
fn(x<y,x>=y);
```

## prints {"mode":"copy"}: code

```
fn(x < y, x >= y)

```
