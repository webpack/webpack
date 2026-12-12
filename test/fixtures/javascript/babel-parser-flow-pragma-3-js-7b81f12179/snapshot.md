## tokenizes: tokens

```
comment[0,20|2,20|0,2]// comment[21,29|23,29|21,23]// name[30,33] </>/<=/>=[33,34] name[34,35] </>/<=/>=[35,36] ([36,37] name[37,38] )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ExpressionStatement[30,40]
    expression: BinaryExpression[30,39] operator=">"
      left: BinaryExpression[30,35] operator="<"
        left: Identifier[30,33] name="foo"
        right: Identifier[34,35] name="x"
      right: Identifier[37,38] name="y"
```

## prints {"mode":"beautify"}: code

```
foo < x > y;
```

## prints {"mode":"minify"}: code

```
foo<x>y;
```

## prints {"mode":"copy"}: code

```
// arbitrary comment
// @flow
foo<x>(y);
```
