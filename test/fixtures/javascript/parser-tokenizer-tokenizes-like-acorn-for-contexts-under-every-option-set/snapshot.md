## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] regexp[7,11|8,10]=/re/ .[11,12] name[12,16] ([16,17] name[17,18] )[18,19] ;[19,20] while[21,26] ([27,28] name[28,29] )[29,30] regexp[31,34|32,33]=/x/ ;[34,35] ([36,37] name[37,38] )[38,39] /[40,41] name[42,43] ;[43,44] name[45,46] ([46,47] )[47,48] /[49,50] num[51,52] ;[52,53] name[54,55] [[55,56] num[56,57] ][57,58] /[59,60] num[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: IfStatement[0,20]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,20]
      expression: CallExpression[7,19]
        callee: MemberExpression[7,16]
          object: Literal[7,11] raw="/re/"
          property: Identifier[12,16] name="test"
        arguments: Identifier[17,18] name="b"
  body[1]: WhileStatement[21,35]
    test: Identifier[28,29] name="a"
    body: ExpressionStatement[31,35]
      expression: Literal[31,34] raw="/x/"
  body[2]: ExpressionStatement[36,44]
    expression: BinaryExpression[36,43] operator="/"
      left: Identifier[37,38] name="a"
      right: Identifier[42,43] name="b"
  body[3]: ExpressionStatement[45,53]
    expression: BinaryExpression[45,52] operator="/"
      left: CallExpression[45,48]
        callee: Identifier[45,46] name="f"
      right: Literal[51,52] value=2 raw="2"
  body[4]: ExpressionStatement[54,62]
    expression: BinaryExpression[54,62] operator="/"
      left: MemberExpression[54,58] computed
        object: Identifier[54,55] name="a"
        property: Literal[56,57] value=0 raw="0"
      right: Literal[61,62] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
if (a) /re/.test(b);
while (a) /x/;
a / b;
f() / 2;
a[0] / 2;
```

## prints {"mode":"minify"}: code

```
if(a)/re/.test(b);while(a)/x/;a/b;f()/2;a[0]/2;
```

## prints {"mode":"copy"}: code

```
if (a) /re/.test(b); while (a) /x/; (a) / b; f() / 2; a[0] / 2
```
