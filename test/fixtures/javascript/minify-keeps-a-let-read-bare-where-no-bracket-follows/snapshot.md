## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] void[7,11] name[12,15] ;[15,16] if[17,19] ([20,21] name[21,22] )[22,23] num[24,25] ==/!=/===/!==[26,28] name[29,32] .[32,33] name[33,34] ;[34,35] if[36,38] ([39,40] name[40,43] )[43,44] ;[44,45] if[46,48] ([49,50] name[50,53] )[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] else[60,64] name[65,66] ([66,67] )[67,68] ;[68,69] ([70,71] num[71,72] ||[73,75] name[76,79] )[79,80] [[80,81] num[81,82] ][82,83] ;[83,84] end=85
```

## parses: tree

```
Program[0,85] sourceType="script"
  body[0]: IfStatement[0,16]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,16]
      expression: UnaryExpression[7,15] prefix operator="void"
        argument: Identifier[12,15] name="let"
  body[1]: IfStatement[17,35]
    test: Identifier[21,22] name="b"
    consequent: ExpressionStatement[24,35]
      expression: BinaryExpression[24,34] operator="=="
        left: Literal[24,25] value=1 raw="1"
        right: MemberExpression[29,34]
          object: Identifier[29,32] name="let"
          property: Identifier[33,34] name="c"
  body[2]: IfStatement[36,45]
    test: Identifier[40,43] name="let"
    consequent: EmptyStatement[44,45]
  body[3]: IfStatement[46,69]
    test: Identifier[50,53] name="let"
    consequent: ExpressionStatement[55,59]
      expression: CallExpression[55,58]
        callee: Identifier[55,56] name="d"
    alternate: ExpressionStatement[65,69]
      expression: CallExpression[65,68]
        callee: Identifier[65,66] name="e"
  body[4]: ExpressionStatement[70,84]
    expression: MemberExpression[70,83] computed
      object: LogicalExpression[71,79] operator="||"
        left: Literal[71,72] value=0 raw="0"
        right: Identifier[76,79] name="let"
      property: Literal[81,82] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:12)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
a&&let,b&&let.c==1,let,let?d():e();(let)[0];
```
