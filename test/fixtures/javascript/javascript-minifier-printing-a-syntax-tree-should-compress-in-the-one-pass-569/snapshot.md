## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,9] ,[9,10] name[10,11] =[11,12] name[12,15] ;[15,16] name[16,17] ?[17,18] name[18,19] _=[19,22] num[22,23] :[23,24] name[24,25] _=[25,28] num[28,29] ;[29,30] name[30,31] ([31,32] )[32,33] ?[33,34] name[34,35] _=[35,38] num[38,39] :[39,40] name[40,41] _=[41,44] num[44,45] ;[45,46] name[46,47] ?[47,48] name[48,49] _=[49,52] num[52,53] :[53,54] name[54,55] _=[55,58] num[58,59] ;[59,60] name[60,61] ?[61,62] name[62,63] _=[63,65] num[65,66] :[66,67] name[67,68] _=[68,70] num[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Identifier[6,9] name="foo"
    declarations[1]: VariableDeclarator[10,15]
      id: Identifier[10,11] name="x"
      init: Identifier[12,15] name="bar"
  body[1]: ExpressionStatement[16,30]
    expression: ConditionalExpression[16,29]
      test: Identifier[16,17] name="x"
      consequent: AssignmentExpression[18,23] operator="||="
        left: Identifier[18,19] name="a"
        right: Literal[22,23] value=1 raw="1"
      alternate: AssignmentExpression[24,29] operator="||="
        left: Identifier[24,25] name="a"
        right: Literal[28,29] value=2 raw="2"
  body[2]: ExpressionStatement[30,46]
    expression: ConditionalExpression[30,45]
      test: CallExpression[30,33]
        callee: Identifier[30,31] name="f"
      consequent: AssignmentExpression[34,39] operator="||="
        left: Identifier[34,35] name="a"
        right: Literal[38,39] value=1 raw="1"
      alternate: AssignmentExpression[40,45] operator="||="
        left: Identifier[40,41] name="a"
        right: Literal[44,45] value=2 raw="2"
  body[3]: ExpressionStatement[46,60]
    expression: ConditionalExpression[46,59]
      test: Identifier[46,47] name="x"
      consequent: AssignmentExpression[48,53] operator="||="
        left: Identifier[48,49] name="a"
        right: Literal[52,53] value=1 raw="1"
      alternate: AssignmentExpression[54,59] operator="&&="
        left: Identifier[54,55] name="a"
        right: Literal[58,59] value=2 raw="2"
  body[4]: ExpressionStatement[60,71]
    expression: ConditionalExpression[60,71]
      test: Identifier[60,61] name="x"
      consequent: AssignmentExpression[62,66] operator="+="
        left: Identifier[62,63] name="a"
        right: Literal[65,66] value=1 raw="1"
      alternate: AssignmentExpression[67,71] operator="+="
        left: Identifier[67,68] name="a"
        right: Literal[70,71] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
var a = foo, x = bar;
x ? a ||= 1 : a ||= 2;
f() ? a ||= 1 : a ||= 2;
x ? a ||= 1 : a &&= 2;
x ? a += 1 : a += 2;
```

## prints {"mode":"minify"}: code

```
var a=foo,x=bar;x?a||=1:a||=2;f()?a||=1:a||=2;x?a||=1:a&&=2;x?a+=1:a+=2;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
var a=foo,x=bar;a||=x?1:2,f()?a||=1:a||=2,x?a||=1:a&&=2,a+=x?1:2;
```

## prints {"mode":"copy"}: code

```
var a=foo,x=bar;x?a||=1:a||=2;f()?a||=1:a||=2;x?a||=1:a&&=2;x?a+=1:a+=2
```
