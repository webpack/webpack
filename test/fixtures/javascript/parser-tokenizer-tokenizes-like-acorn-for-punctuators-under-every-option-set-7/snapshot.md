## tokenizes: tokens

```
name[0,1] ==/!=/===/!==[2,4] name[5,6] ;[6,7] name[8,9] ==/!=/===/!==[10,13] name[14,15] ;[15,16] name[17,18] ==/!=/===/!==[19,21] name[22,23] ;[23,24] name[25,26] ==/!=/===/!==[27,30] name[31,32] ;[32,33] name[34,35] =[36,37] name[38,39] ;[39,40] ([41,42] name[42,43] )[43,44] =>[45,47] name[48,49] ;[49,50] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="=="
      left: Identifier[0,1] name="a"
      right: Identifier[5,6] name="b"
  body[1]: ExpressionStatement[8,16]
    expression: BinaryExpression[8,15] operator="==="
      left: Identifier[8,9] name="a"
      right: Identifier[14,15] name="b"
  body[2]: ExpressionStatement[17,24]
    expression: BinaryExpression[17,23] operator="!="
      left: Identifier[17,18] name="a"
      right: Identifier[22,23] name="b"
  body[3]: ExpressionStatement[25,33]
    expression: BinaryExpression[25,32] operator="!=="
      left: Identifier[25,26] name="a"
      right: Identifier[31,32] name="b"
  body[4]: ExpressionStatement[34,40]
    expression: AssignmentExpression[34,39] operator="="
      left: Identifier[34,35] name="a"
      right: Identifier[38,39] name="b"
  body[5]: ExpressionStatement[41,50]
    expression: ArrowFunctionExpression[41,49] expression
      params: Identifier[42,43] name="a"
      body: Identifier[48,49] name="b"
```

## prints {"mode":"beautify"}: code

```
a == b;
a === b;
a != b;
a !== b;
a = b;
(a) => b;
```

## prints {"mode":"minify"}: code

```
a==b;a===b;a!=b;a!==b;a=b;a=>b;
```

## prints {"mode":"copy"}: code

```
a == b; a === b; a != b; a !== b; a = b; (a) => b;
```
