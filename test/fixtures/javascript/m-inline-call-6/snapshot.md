## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] function[5,13] name[14,15] ([15,16] name[16,17] )[17,18] {[19,20] return[21,27] name[28,29] ([29,30] name[30,31] +/-[32,33] num[34,35] )[35,36] ;[36,37] }[38,39] )[39,40] ([40,41] num[41,42] )[42,43] ;[43,44] name[45,46] =[47,48] ([49,50] function[50,58] name[59,60] ([60,61] name[61,62] )[62,63] {[64,65] if[66,68] ([69,70] name[70,71] )[71,72] name[73,74] ([74,75] name[75,76] +/-[77,78] num[79,80] )[80,81] ;[81,82] return[83,89] name[90,91] ([91,92] name[92,93] )[93,94] ;[94,95] }[96,97] )[97,98] ([98,99] num[99,100] )[100,101] ;[101,102] name[103,104] =[105,106] ([107,108] function[108,116] name[117,118] ([118,119] name[119,120] )[120,121] {[122,123] return[124,130] name[131,132] ([132,133] name[133,134] ,[134,135] name[136,137] )[137,138] ;[138,139] }[140,141] )[141,142] ([142,143] num[143,144] )[144,145] ;[145,146] end=147
```

## parses: tree

```
Program[0,147] sourceType="module"
  body[0]: ExpressionStatement[0,44]
    expression: AssignmentExpression[0,43] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,43]
        callee: FunctionExpression[5,39]
          id: Identifier[14,15] name="f"
          params: Identifier[16,17] name="a"
          body: BlockStatement[19,39]
            body: ReturnStatement[21,37]
              argument: CallExpression[28,36]
                callee: Identifier[28,29] name="g"
                arguments: BinaryExpression[30,35] operator="+"
                  left: Identifier[30,31] name="a"
                  right: Literal[34,35] value=1 raw="1"
        arguments: Literal[41,42] value=2 raw="2"
  body[1]: ExpressionStatement[45,102]
    expression: AssignmentExpression[45,101] operator="="
      left: Identifier[45,46] name="y"
      right: CallExpression[49,101]
        callee: FunctionExpression[50,97]
          id: Identifier[59,60] name="f"
          params: Identifier[61,62] name="a"
          body: BlockStatement[64,97]
            body[0]: IfStatement[66,82]
              test: Identifier[70,71] name="a"
              consequent: ExpressionStatement[73,82]
                expression: CallExpression[73,81]
                  callee: Identifier[73,74] name="f"
                  arguments: BinaryExpression[75,80] operator="-"
                    left: Identifier[75,76] name="a"
                    right: Literal[79,80] value=1 raw="1"
            body[1]: ReturnStatement[83,95]
              argument: CallExpression[90,94]
                callee: Identifier[90,91] name="g"
                arguments: Identifier[92,93] name="a"
        arguments: Literal[99,100] value=2 raw="2"
  body[2]: ExpressionStatement[103,146]
    expression: AssignmentExpression[103,145] operator="="
      left: Identifier[103,104] name="z"
      right: CallExpression[107,145]
        callee: FunctionExpression[108,141]
          id: Identifier[117,118] name="f"
          params: Identifier[119,120] name="a"
          body: BlockStatement[122,141]
            body: ReturnStatement[124,139]
              argument: CallExpression[131,138]
                callee: Identifier[131,132] name="g"
                arguments[0]: Identifier[133,134] name="a"
                arguments[1]: Identifier[136,137] name="f"
        arguments: Literal[143,144] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x =
  function f(a) {
    return g(a + 1);
  }(2);
y =
  function f(a) {
    if (a) f(a - 1);
    return g(a);
  }(2);
z =
  function f(a) {
    return g(a, f);
  }(2);
```

## prints {"mode":"minify"}: code

```
x=function f(a){return g(a+1)}(2);y=function f(a){if(a)f(a-1);return g(a)}(2);z=function f(a){return g(a,f)}(2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
x=g(3),y=function f(a){return a&&f(a-1),g(a)}(2),z=function f(a){return g(a,f)}(2);
```

## prints {"mode":"copy"}: code

```
x = (function f(a) { return g(a + 1); })(2);
y = (function f(a) { if (a) f(a - 1); return g(a); })(2);
z = (function f(a) { return g(a, f); })(2);

```
