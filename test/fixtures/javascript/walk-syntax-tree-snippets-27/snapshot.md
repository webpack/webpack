## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] in[6,8] name[9,10] )[10,11] name[12,14] ([14,15] num[15,16] )[16,17] ;[17,18] else[19,23] name[24,26] ([26,27] num[27,28] )[28,29] ;[29,30] name[31,32] =[33,34] name[35,36] in[37,39] name[40,41] ?[42,43] name[44,46] ([46,47] num[47,48] )[48,49] :[50,51] name[52,54] ([54,55] num[55,56] )[56,57] ;[57,58] var[59,62] name[63,65] =[66,67] name[68,69] ;[69,70] name[71,73] =[74,75] name[76,77] ;[77,78] name[79,81] ([81,82] name[82,83] )[83,84] ;[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: IfStatement[0,30]
    test: BinaryExpression[4,10] operator="in"
      left: Identifier[4,5] name="a"
      right: Identifier[9,10] name="b"
    consequent: ExpressionStatement[12,18]
      expression: CallExpression[12,17]
        callee: Identifier[12,14] name="fn"
        arguments: Literal[15,16] value=1 raw="1"
    alternate: ExpressionStatement[24,30]
      expression: CallExpression[24,29]
        callee: Identifier[24,26] name="fn"
        arguments: Literal[27,28] value=2 raw="2"
  body[1]: ExpressionStatement[31,58]
    expression: AssignmentExpression[31,57] operator="="
      left: Identifier[31,32] name="x"
      right: ConditionalExpression[35,57]
        test: BinaryExpression[35,41] operator="in"
          left: Identifier[35,36] name="a"
          right: Identifier[40,41] name="b"
        consequent: CallExpression[44,49]
          callee: Identifier[44,46] name="fn"
          arguments: Literal[47,48] value=3 raw="3"
        alternate: CallExpression[52,57]
          callee: Identifier[52,54] name="fn"
          arguments: Literal[55,56] value=4 raw="4"
  body[2]: VariableDeclaration[59,70] kind="var"
    declarations: VariableDeclarator[63,69]
      id: Identifier[63,65] name="bb"
      init: Identifier[68,69] name="b"
  body[3]: ExpressionStatement[71,78]
    expression: AssignmentExpression[71,77] operator="="
      left: Identifier[71,73] name="bb"
      right: Identifier[76,77] name="b"
  body[4]: ExpressionStatement[79,85]
    expression: CallExpression[79,84]
      callee: Identifier[79,81] name="fn"
      arguments: Identifier[82,83] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a in b) fn(1); else fn(2);
x = a in b ? fn(3) : fn(4);
var bb = b;
bb = b;
fn(b);
```

## prints {"mode":"minify"}: code

```
if(a in b)fn(1);else fn(2);x=a in b?fn(3):fn(4);var bb=b;bb=b;fn(b);
```

## prints {"mode":"copy"}: code

```
if (a in b) fn(1); else fn(2); x = a in b ? fn(3) : fn(4); var bb = b; bb = b; fn(b);
```
