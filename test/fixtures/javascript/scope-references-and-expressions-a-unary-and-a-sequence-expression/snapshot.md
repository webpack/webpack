## tokenizes: tokens

```
delete[0,6] name[7,8] .[8,9] name[9,10] ;[10,11] typeof[12,18] name[19,20] ;[20,21] void[22,26] name[27,28] ;[28,29] ([30,31] name[31,32] ,[32,33] name[34,35] ,[35,36] name[37,38] )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: UnaryExpression[0,10] prefix operator="delete"
      argument: MemberExpression[7,10]
        object: Identifier[7,8] name="a"
        property: Identifier[9,10] name="b"
  body[1]: ExpressionStatement[12,21]
    expression: UnaryExpression[12,20] prefix operator="typeof"
      argument: Identifier[19,20] name="c"
  body[2]: ExpressionStatement[22,29]
    expression: UnaryExpression[22,28] prefix operator="void"
      argument: Identifier[27,28] name="d"
  body[3]: ExpressionStatement[30,40]
    expression: SequenceExpression[31,38]
      expressions[0]: Identifier[31,32] name="a"
      expressions[1]: Identifier[34,35] name="b"
      expressions[2]: Identifier[37,38] name="c"
```

## prints {"mode":"beautify"}: code

```
delete a.b;
typeof c;
void d;
a, b, c;
```

## prints {"mode":"minify"}: code

```
delete a.b;typeof c;void d;a,b,c;
```

## prints {"mode":"copy"}: code

```
delete a.b; typeof c; void d; (a, b, c);
```
