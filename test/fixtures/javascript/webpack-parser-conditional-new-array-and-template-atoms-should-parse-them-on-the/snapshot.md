## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] name[8,9] ;[9,10] new[11,14] name[15,16] ;[16,17] new[18,21] name[22,23] ([23,24] num[24,25] )[25,26] ;[26,27] [[28,29] num[29,30] ,[30,31] ,[32,33] num[34,35] ][35,36] ;[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: ConditionalExpression[0,9]
      test: Identifier[0,1] name="a"
      consequent: Identifier[4,5] name="b"
      alternate: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,17]
    expression: NewExpression[11,16]
      callee: Identifier[15,16] name="A"
  body[2]: ExpressionStatement[18,27]
    expression: NewExpression[18,26]
      callee: Identifier[22,23] name="B"
      arguments: Literal[24,25] value=1 raw="1"
  body[3]: ExpressionStatement[28,37]
    expression: ArrayExpression[28,36]
      elements[0]: Literal[29,30] value=1 raw="1"
      elements[1]: null
      elements[2]: Literal[34,35] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
a ? b : c;
new A();
new B(1);
[1, , 2];
```

## prints {"mode":"minify"}: code

```
a?b:c;new A;new B(1);[1,,2];
```

## prints {"mode":"copy"}: code

```
a ? b : c; new A; new B(1); [1, , 2];
```
