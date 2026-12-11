## tokenizes: tokens

```
name[0,3] </>/<=/>=[3,4] name[4,5] </>/<=/>=[5,6] ([6,7] name[7,8] )[8,9] ;[9,10] comment[11,19|13,19|11,13]// name[20,23] </>/<=/>=[23,24] name[24,25] </>/<=/>=[25,26] ([26,27] name[27,28] )[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator=">"
      left: BinaryExpression[0,5] operator="<"
        left: Identifier[0,3] name="foo"
        right: Identifier[4,5] name="x"
      right: Identifier[7,8] name="y"
  body[1]: ExpressionStatement[20,30]
    expression: BinaryExpression[20,29] operator=">"
      left: BinaryExpression[20,25] operator="<"
        left: Identifier[20,23] name="foo"
        right: Identifier[24,25] name="x"
      right: Identifier[27,28] name="y"
```

## prints {"mode":"beautify"}: code

```
foo < x > y;
foo < x > y;
```

## prints {"mode":"minify"}: code

```
foo<x>y;foo<x>y;
```

## prints {"mode":"copy"}: code

```
foo<x>(y);
// @flow
foo<x>(y);
```
