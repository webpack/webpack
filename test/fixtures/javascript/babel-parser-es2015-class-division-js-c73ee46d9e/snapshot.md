## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[9,10] }[10,11] /[12,13] name[14,17] name[19,20] =[21,22] class[23,28] {[28,29] }[29,30] /[31,32] name[33,36] /[37,38] name[39,40] ([42,43] name[43,44] =[45,46] class[47,52] {[52,53] }[53,54] /[55,56] name[57,60] )[60,61] ([63,64] name[64,65] =[66,67] class[68,73] {[73,74] }[74,75] /[76,77] name[78,81] /[82,83] name[84,85] )[85,86] end=87
```

## parses: tree

```
Program[0,87] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,17] operator="/"
        left: ClassExpression[4,11]
          body: ClassBody[9,11]
        right: Identifier[14,17] name="foo"
  body[1]: ExpressionStatement[19,86]
    expression: AssignmentExpression[19,86] operator="="
      left: Identifier[19,20] name="x"
      right: BinaryExpression[23,86] operator="/"
        left: BinaryExpression[23,36] operator="/"
          left: ClassExpression[23,30]
            body: ClassBody[28,30]
          right: Identifier[33,36] name="foo"
        right: CallExpression[39,86]
          callee: CallExpression[39,61]
            callee: Identifier[39,40] name="g"
            arguments: AssignmentExpression[43,60] operator="="
              left: Identifier[43,44] name="x"
              right: BinaryExpression[47,60] operator="/"
                left: ClassExpression[47,54]
                  body: ClassBody[52,54]
                right: Identifier[57,60] name="foo"
          arguments: AssignmentExpression[64,85] operator="="
            left: Identifier[64,65] name="x"
            right: BinaryExpression[68,85] operator="/"
              left: BinaryExpression[68,81] operator="/"
                left: ClassExpression[68,75]
                  body: ClassBody[73,75]
                right: Identifier[78,81] name="foo"
              right: Identifier[84,85] name="g"
```

## prints {"mode":"beautify"}: code

```
x = class {} / foo;

x = class {} / foo / g(x = class {} / foo)(x = class {} / foo / g);
```

## prints {"mode":"minify"}: code

```
x=class{}/foo;x=class{}/foo/g(x=class{}/foo)(x=class{}/foo/g);
```

## prints {"mode":"copy"}: code

```
x = class{} / foo

x = class{}
/ foo / g

(x = class{} / foo)

(x = class{}
/ foo / g)

```
