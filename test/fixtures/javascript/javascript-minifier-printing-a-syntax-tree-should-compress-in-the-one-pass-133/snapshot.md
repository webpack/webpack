## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] num[24,25] ,[25,26] name[27,28] =[29,30] num[31,32] ;[32,33] true[34,38] ?[39,40] name[41,42] =[43,44] num[45,46] :[47,48] name[49,50] =[51,52] num[53,54] ;[54,55] name[56,57] ?[58,59] ([60,61] num[61,62] ?[63,64] name[65,66] =[67,68] num[69,70] :[71,72] name[73,74] =[75,76] num[77,78] )[78,79] :[80,81] name[82,83] =[84,85] num[86,87] ;[87,88] return[89,95] [[96,97] name[97,98] ,[98,99] name[100,101] ][101,102] }[103,104] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body: FunctionDeclaration[0,104]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="c"
    body: BlockStatement[14,104]
      body[0]: VariableDeclaration[16,33] kind="var"
        declarations[0]: VariableDeclarator[20,25]
          id: Identifier[20,21] name="a"
          init: Literal[24,25] value=0 raw="0"
        declarations[1]: VariableDeclarator[27,32]
          id: Identifier[27,28] name="b"
          init: Literal[31,32] value=0 raw="0"
      body[1]: ExpressionStatement[34,55]
        expression: ConditionalExpression[34,54]
          test: Literal[34,38] value=true raw="true"
          consequent: AssignmentExpression[41,46] operator="="
            left: Identifier[41,42] name="a"
            right: Literal[45,46] value=1 raw="1"
          alternate: AssignmentExpression[49,54] operator="="
            left: Identifier[49,50] name="a"
            right: Literal[53,54] value=2 raw="2"
      body[2]: ExpressionStatement[56,88]
        expression: ConditionalExpression[56,87]
          test: Identifier[56,57] name="c"
          consequent: ConditionalExpression[61,78]
            test: Literal[61,62] value=0 raw="0"
            consequent: AssignmentExpression[65,70] operator="="
              left: Identifier[65,66] name="b"
              right: Literal[69,70] value=1 raw="1"
            alternate: AssignmentExpression[73,78] operator="="
              left: Identifier[73,74] name="b"
              right: Literal[77,78] value=2 raw="2"
          alternate: AssignmentExpression[82,87] operator="="
            left: Identifier[82,83] name="b"
            right: Literal[86,87] value=3 raw="3"
      body[3]: ReturnStatement[89,102]
        argument: ArrayExpression[96,102]
          elements[0]: Identifier[97,98] name="a"
          elements[1]: Identifier[100,101] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(c) {
  var a = 0, b = 0;
  true ? a = 1 : a = 2;
  c ? 0 ? b = 1 : b = 2 : b = 3;
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
function f(c){var a=0,b=0;true?a=1:a=2;c?0?b=1:b=2:b=3;return[a,b]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){var b=0,r=0;return b=1,r=a?2:3,[b,r]}
```

## prints {"mode":"copy"}: code

```
function f(c) { var a = 0, b = 0; true ? a = 1 : a = 2; c ? (0 ? b = 1 : b = 2) : b = 3; return [a, b] }
```
