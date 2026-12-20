## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ;[8,9] else[10,14] regexp[15,19|16,18]=/re/ ;[19,20] name[21,22] ++/--[22,24] /[25,26] num[27,28] ;[28,29] ++/--[30,32] regexp[32,36|33,35]=/re/ .[36,37] name[37,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: IfStatement[0,20]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,9]
      expression: Identifier[7,8] name="b"
    alternate: ExpressionStatement[15,20]
      expression: Literal[15,19] raw="/re/"
  body[1]: ExpressionStatement[21,29]
    expression: BinaryExpression[21,28] operator="/"
      left: UpdateExpression[21,24] operator="++"
        argument: Identifier[21,22] name="a"
      right: Literal[27,28] value=2 raw="2"
  body[2]: ExpressionStatement[30,46]
    expression: UpdateExpression[30,46] prefix operator="++"
      argument: MemberExpression[32,46]
        object: Literal[32,36] raw="/re/"
        property: Identifier[37,46] name="lastIndex"
```

## prints {"mode":"beautify"}: code

```
if (a) b; else /re/;
a++ / 2;
++/re/.lastIndex;
```

## prints {"mode":"minify"}: code

```
if(a)b;else/re/;a++/2;++/re/.lastIndex;
```

## prints {"mode":"copy"}: code

```
if (a) b; else /re/; a++ / 2; ++/re/.lastIndex
```
