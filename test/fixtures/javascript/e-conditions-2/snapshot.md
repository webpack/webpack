## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] num[8,9] :[10,11] num[12,13] ;[13,14] name[15,16] =[17,18] !/~[19,20] name[20,21] ?[22,23] num[24,25] :[26,27] num[28,29] ;[29,30] name[31,32] =[33,34] name[35,36] ?[37,38] num[39,40] :[41,42] num[43,44] ;[44,45] name[46,47] ([47,48] name[48,49] ?[50,51] num[52,53] :[54,55] num[56,57] )[57,58] ;[58,59] name[60,61] =[62,63] ([64,65] name[65,66] ||[67,69] name[70,71] )[71,72] ?[73,74] num[75,76] :[77,78] num[79,80] ;[80,81] name[82,83] ?[84,85] name[86,87] =[88,89] num[90,91] :[92,93] name[94,95] =[96,97] num[98,99] ;[99,100] function[101,109] name[110,111] ([111,112] name[112,113] ,[113,114] name[115,116] )[116,117] {[118,119] name[121,122] ?[123,124] name[125,126] =[127,128] num[129,130] :[131,132] name[133,134] =[135,136] num[137,138] ;[138,139] return[141,147] name[148,149] ;[149,150] }[151,152] function[153,161] name[162,163] ([163,164] name[164,165] ,[165,166] name[167,168] )[168,169] {[170,171] name[173,174] ?[175,176] name[177,178] .[178,179] name[179,180] =[181,182] num[183,184] :[185,186] name[187,188] .[188,189] name[189,190] =[191,192] num[193,194] ;[194,195] }[196,197] end=198
```

## parses: tree

```
Program[0,198] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,13]
        test: Identifier[4,5] name="y"
        consequent: Literal[8,9] value=0 raw="0"
        alternate: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,30]
    expression: AssignmentExpression[15,29] operator="="
      left: Identifier[15,16] name="x"
      right: ConditionalExpression[19,29]
        test: UnaryExpression[19,21] prefix operator="!"
          argument: Identifier[20,21] name="y"
        consequent: Literal[24,25] value=1 raw="1"
        alternate: Literal[28,29] value=0 raw="0"
  body[2]: ExpressionStatement[31,45]
    expression: AssignmentExpression[31,44] operator="="
      left: Identifier[31,32] name="x"
      right: ConditionalExpression[35,44]
        test: Identifier[35,36] name="y"
        consequent: Literal[39,40] value=1 raw="1"
        alternate: Literal[43,44] value=0 raw="0"
  body[3]: ExpressionStatement[46,59]
    expression: CallExpression[46,58]
      callee: Identifier[46,47] name="f"
      arguments: ConditionalExpression[48,57]
        test: Identifier[48,49] name="y"
        consequent: Literal[52,53] value=0 raw="0"
        alternate: Literal[56,57] value=1 raw="1"
  body[4]: ExpressionStatement[60,81]
    expression: AssignmentExpression[60,80] operator="="
      left: Identifier[60,61] name="x"
      right: ConditionalExpression[64,80]
        test: LogicalExpression[65,71] operator="||"
          left: Identifier[65,66] name="a"
          right: Identifier[70,71] name="b"
        consequent: Literal[75,76] value=0 raw="0"
        alternate: Literal[79,80] value=1 raw="1"
  body[5]: ExpressionStatement[82,100]
    expression: ConditionalExpression[82,99]
      test: Identifier[82,83] name="x"
      consequent: AssignmentExpression[86,91] operator="="
        left: Identifier[86,87] name="a"
        right: Literal[90,91] value=0 raw="0"
      alternate: AssignmentExpression[94,99] operator="="
        left: Identifier[94,95] name="a"
        right: Literal[98,99] value=1 raw="1"
  body[6]: FunctionDeclaration[101,152]
    id: Identifier[110,111] name="g"
    params[0]: Identifier[112,113] name="a"
    params[1]: Identifier[115,116] name="b"
    body: BlockStatement[118,152]
      body[0]: ExpressionStatement[121,139]
        expression: ConditionalExpression[121,138]
          test: Identifier[121,122] name="a"
          consequent: AssignmentExpression[125,130] operator="="
            left: Identifier[125,126] name="b"
            right: Literal[129,130] value=0 raw="0"
          alternate: AssignmentExpression[133,138] operator="="
            left: Identifier[133,134] name="b"
            right: Literal[137,138] value=1 raw="1"
      body[1]: ReturnStatement[141,150]
        argument: Identifier[148,149] name="b"
  body[7]: FunctionDeclaration[153,197]
    id: Identifier[162,163] name="h"
    params[0]: Identifier[164,165] name="o"
    params[1]: Identifier[167,168] name="t"
    body: BlockStatement[170,197]
      body: ExpressionStatement[173,195]
        expression: ConditionalExpression[173,194]
          test: Identifier[173,174] name="t"
          consequent: AssignmentExpression[177,184] operator="="
            left: MemberExpression[177,180]
              object: Identifier[177,178] name="o"
              property: Identifier[179,180] name="b"
            right: Literal[183,184] value=0 raw="0"
          alternate: AssignmentExpression[187,194] operator="="
            left: MemberExpression[187,190]
              object: Identifier[187,188] name="o"
              property: Identifier[189,190] name="b"
            right: Literal[193,194] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = y ? 0 : 1;
x = !y ? 1 : 0;
x = y ? 1 : 0;
f(y ? 0 : 1);
x = a || b ? 0 : 1;
x ? a = 0 : a = 1;
function g(a, b) {
  a ? b = 0 : b = 1;
  return b;
}
function h(o, t) {
  t ? o.b = 0 : o.b = 1;
}
```

## prints {"mode":"minify"}: code

```
x=y?0:1;x=!y?1:0;x=y?1:0;f(y?0:1);x=a||b?0:1;x?a=0:a=1;function g(a,b){a?b=0:b=1;return b}function h(o,t){t?o.b=0:o.b=1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
x=+!y,x=+!y,x=y?1:0,f(y?0:1),a=(x=a||b?0:1)?0:1;function g(a,b){return b=+!a,b}function h(o,t){o.b=+!t}
```

## prints {"mode":"copy"}: code

```
x = y ? 0 : 1;
x = !y ? 1 : 0;
x = y ? 1 : 0;
f(y ? 0 : 1);
x = (a || b) ? 0 : 1;
x ? a = 0 : a = 1;
function g(a, b) {
	a ? b = 0 : b = 1;
	return b;
}
function h(o, t) {
	t ? o.b = 0 : o.b = 1;
}

```
