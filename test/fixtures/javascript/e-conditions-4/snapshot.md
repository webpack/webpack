## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] name[8,9] ;[9,10] name[11,12] =[13,14] name[15,16] ?[17,18] ([19,20] name[20,21] ,[21,22] name[23,24] )[24,25] :[26,27] name[28,29] ;[29,30] name[31,32] =[33,34] name[35,36] ?[37,38] name[39,40] ||[41,43] name[44,45] :[46,47] name[48,49] ;[49,50] name[51,52] =[53,54] name[55,56] ?[57,58] function[59,67] ([68,69] )[69,70] {[71,72] }[72,73] ([73,74] )[74,75] :[76,77] name[78,79] ;[79,80] function[81,89] name[90,91] ([91,92] name[92,93] )[93,94] {[95,96] return[98,104] name[105,106] ?[107,108] name[109,110] :[111,112] name[113,114] ;[114,115] }[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: ConditionalExpression[0,9]
      test: Identifier[0,1] name="a"
      consequent: Identifier[4,5] name="b"
      alternate: Identifier[8,9] name="a"
  body[1]: ExpressionStatement[11,30]
    expression: AssignmentExpression[11,29] operator="="
      left: Identifier[11,12] name="x"
      right: ConditionalExpression[15,29]
        test: Identifier[15,16] name="a"
        consequent: SequenceExpression[20,24]
          expressions[0]: Identifier[20,21] name="b"
          expressions[1]: Identifier[23,24] name="c"
        alternate: Identifier[28,29] name="a"
  body[2]: ExpressionStatement[31,50]
    expression: AssignmentExpression[31,49] operator="="
      left: Identifier[31,32] name="x"
      right: ConditionalExpression[35,49]
        test: Identifier[35,36] name="a"
        consequent: LogicalExpression[39,45] operator="||"
          left: Identifier[39,40] name="b"
          right: Identifier[44,45] name="c"
        alternate: Identifier[48,49] name="a"
  body[3]: ExpressionStatement[51,80]
    expression: AssignmentExpression[51,79] operator="="
      left: Identifier[51,52] name="x"
      right: ConditionalExpression[55,79]
        test: Identifier[55,56] name="a"
        consequent: CallExpression[59,75]
          callee: FunctionExpression[59,73]
            body: BlockStatement[71,73]
        alternate: Identifier[78,79] name="a"
  body[4]: FunctionDeclaration[81,117]
    id: Identifier[90,91] name="f"
    params: Identifier[92,93] name="a"
    body: BlockStatement[95,117]
      body: ReturnStatement[98,115]
        argument: ConditionalExpression[105,114]
          test: Identifier[105,106] name="a"
          consequent: Identifier[109,110] name="b"
          alternate: Identifier[113,114] name="a"
```

## prints {"mode":"beautify"}: code

```
a ? b : a;
x = a ? (b, c) : a;
x = a ? b || c : a;
x = a ? function () {}() : a;
function f(a) {
  return a ? b : a;
}
```

## prints {"mode":"minify"}: code

```
a?b:a;x=a?(b,c):a;x=a?b||c:a;x=a?function(){}():a;function f(a){return a?b:a}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
a&&b,x=a&&(b,c),x=a?b||c:a,x=a?function(){}():a;function f(a){return a&&b}
```

## prints {"mode":"copy"}: code

```
a ? b : a;
x = a ? (b, c) : a;
x = a ? b || c : a;
x = a ? function () {}() : a;
function f(a) {
	return a ? b : a;
}

```
