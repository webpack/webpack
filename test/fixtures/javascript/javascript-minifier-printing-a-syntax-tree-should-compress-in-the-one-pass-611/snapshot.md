## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] if[5,7] ([7,8] name[8,9] )[9,10] name[10,11] ([11,12] )[12,13] ;[13,14] if[14,16] ([16,17] name[17,18] )[18,19] if[19,21] ([21,22] name[22,23] )[23,24] if[24,26] ([26,27] name[27,28] )[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] if[33,35] ([35,36] name[36,37] )[37,38] {[38,39] if[39,41] ([41,42] name[42,43] )[43,44] {[44,45] if[45,47] ([47,48] name[48,49] )[49,50] name[50,51] ([51,52] )[52,53] }[53,54] }[54,55] else[55,59] name[60,61] ([61,62] )[62,63] ;[63,64] if[64,66] ([66,67] name[67,68] =[68,69] num[69,70] )[70,71] if[71,73] ([73,74] name[74,75] =[75,76] num[76,77] )[77,78] name[78,79] ([79,80] )[80,81] ;[81,82] if[82,84] ([84,85] name[85,86] )[86,87] if[87,89] ([89,90] name[90,91] )[91,92] name[92,93] ([93,94] )[94,95] ;[95,96] else[96,100] name[101,102] ([102,103] )[103,104] ;[104,105] function[105,113] name[114,115] ([115,116] )[116,117] {[117,118] if[118,120] ([120,121] name[121,122] )[122,123] return[123,129] ;[129,130] if[130,132] ([132,133] name[133,134] )[134,135] if[135,137] ([137,138] name[138,139] )[139,140] name[140,141] ([141,142] )[142,143] }[143,144] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: IfStatement[0,14]
    test: Identifier[3,4] name="a"
    consequent: IfStatement[5,14]
      test: Identifier[8,9] name="b"
      consequent: ExpressionStatement[10,14]
        expression: CallExpression[10,13]
          callee: Identifier[10,11] name="c"
  body[1]: IfStatement[14,33]
    test: Identifier[17,18] name="a"
    consequent: IfStatement[19,33]
      test: Identifier[22,23] name="b"
      consequent: IfStatement[24,33]
        test: Identifier[27,28] name="c"
        consequent: ExpressionStatement[29,33]
          expression: CallExpression[29,32]
            callee: Identifier[29,30] name="d"
  body[2]: IfStatement[33,64]
    test: Identifier[36,37] name="p"
    consequent: BlockStatement[38,55]
      body: IfStatement[39,54]
        test: Identifier[42,43] name="a"
        consequent: BlockStatement[44,54]
          body: IfStatement[45,53]
            test: Identifier[48,49] name="b"
            consequent: ExpressionStatement[50,53]
              expression: CallExpression[50,53]
                callee: Identifier[50,51] name="c"
    alternate: ExpressionStatement[60,64]
      expression: CallExpression[60,63]
        callee: Identifier[60,61] name="z"
  body[3]: IfStatement[64,82]
    test: AssignmentExpression[67,70] operator="="
      left: Identifier[67,68] name="a"
      right: Literal[69,70] value=1 raw="1"
    consequent: IfStatement[71,82]
      test: AssignmentExpression[74,77] operator="="
        left: Identifier[74,75] name="b"
        right: Literal[76,77] value=2 raw="2"
      consequent: ExpressionStatement[78,82]
        expression: CallExpression[78,81]
          callee: Identifier[78,79] name="c"
  body[4]: IfStatement[82,105]
    test: Identifier[85,86] name="a"
    consequent: IfStatement[87,105]
      test: Identifier[90,91] name="b"
      consequent: ExpressionStatement[92,96]
        expression: CallExpression[92,95]
          callee: Identifier[92,93] name="c"
      alternate: ExpressionStatement[101,105]
        expression: CallExpression[101,104]
          callee: Identifier[101,102] name="d"
  body[5]: FunctionDeclaration[105,144]
    id: Identifier[114,115] name="f"
    body: BlockStatement[117,144]
      body[0]: IfStatement[118,130]
        test: Identifier[121,122] name="x"
        consequent: ReturnStatement[123,130]
      body[1]: IfStatement[130,143]
        test: Identifier[133,134] name="a"
        consequent: IfStatement[135,143]
          test: Identifier[138,139] name="b"
          consequent: ExpressionStatement[140,143]
            expression: CallExpression[140,143]
              callee: Identifier[140,141] name="c"
```

## prints {"mode":"beautify"}: code

```
if (a) if (b) c();
if (a) if (b) if (c) d();
if (p) {
  if (a) {
    if (b) c();
  }
} else z();
if (a = 1) if (b = 2) c();
if (a) if (b) c(); else d();
function f() {
  if (x) return;
  if (a) if (b) c();
}
```

## prints {"mode":"minify"}: code

```
if(a)if(b)c();if(a)if(b)if(c)d();if(p){if(a){if(b)c()}}else z();if(a=1)if(b=2)c();if(a)if(b)c();else d();function f(){if(x)return;if(a)if(b)c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a&&b)c();if(a&&b&&c)d();if(p){if(a&&b)c()}else z();if(a=1)b=2,c();if(a)b?c():d();function f(){if(!x&&a&&b)c()}
```

## prints {"mode":"copy"}: code

```
if(a)if(b)c();if(a)if(b)if(c)d();if(p){if(a){if(b)c()}}else z();if(a=1)if(b=2)c();if(a)if(b)c();else d();function f(){if(x)return;if(a)if(b)c()}
```
