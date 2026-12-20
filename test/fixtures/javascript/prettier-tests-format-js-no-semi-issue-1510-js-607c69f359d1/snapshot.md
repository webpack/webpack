## tokenizes: tokens

```
name[0,1] ;[1,2] [[4,5] ][5,6] .[6,7] name[7,8] ([8,9] )[9,10] ;[10,11] name[13,14] ;[14,15] comment[16,26|18,26|16,18]// [[28,29] ][29,30] .[30,31] name[31,32] ([32,33] )[33,34] ;[34,35] name[37,38] ;[38,39] comment[41,51|43,51|41,43]// [[53,54] ][54,55] .[55,56] name[56,57] ([57,58] )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[4,11]
    expression: CallExpression[4,10]
      callee: MemberExpression[4,8]
        object: ArrayExpression[4,6]
        property: Identifier[7,8] name="b"
  body[2]: ExpressionStatement[13,15]
    expression: Identifier[13,14] name="a"
  body[3]: ExpressionStatement[28,35]
    expression: CallExpression[28,34]
      callee: MemberExpression[28,32]
        object: ArrayExpression[28,30]
        property: Identifier[31,32] name="b"
  body[4]: ExpressionStatement[37,39]
    expression: Identifier[37,38] name="a"
  body[5]: ExpressionStatement[53,60]
    expression: CallExpression[53,59]
      callee: MemberExpression[53,57]
        object: ArrayExpression[53,55]
        property: Identifier[56,57] name="b"
```

## prints {"mode":"beautify"}: code

```
a;

[].b();

a;
[].b();

a;
[].b();
```

## prints {"mode":"minify"}: code

```
a;[].b();a;[].b();a;[].b();
```

## prints {"mode":"copy"}: code

```
a;

[].b();

a; // comment

[].b();

a;

// comment

[].b();

```
