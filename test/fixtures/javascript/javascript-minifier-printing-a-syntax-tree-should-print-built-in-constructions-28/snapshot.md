## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] ([14,15] name[15,16] ?[16,17] name[17,21] :[21,22] name[22,26] )[26,27] ([27,28] string[28,31|29,30]="x" )[31,32] ;[32,33] ([33,34] name[34,35] ?[35,36] name[36,37] .[37,38] name[38,39] :[39,40] name[40,41] .[41,42] name[42,43] )[43,44] ([44,45] string[45,48|46,47]="y" )[48,49] ;[49,50] ([50,51] name[51,52] ?[52,53] name[53,54] .[54,55] name[55,56] :[56,57] name[57,58] .[58,59] name[59,60] )[60,61] `[61,62] template[62,63] `[63,64] }[64,65] ([65,66] name[66,67] ([67,68] )[68,69] ?[69,70] name[70,74] :[74,75] name[75,79] )[79,80] ([80,81] string[81,84|82,83]="x" )[84,85] ;[85,86] ([86,87] name[87,88] ?[88,89] name[89,90] [[90,91] name[91,92] ([92,93] )[93,94] ][94,95] :[95,96] name[96,97] [[97,98] name[98,99] ([99,100] )[100,101] ][101,102] )[102,103] ([103,104] num[104,105] )[105,106] ;[106,107] ([107,108] name[108,109] ?[109,110] name[110,111] .[111,112] name[112,113] :[113,114] name[114,115] .[115,116] name[116,117] )[117,118] ?.[118,120] ([120,121] num[121,122] )[122,123] end=123
```

## parses: tree

```
Program[0,123] sourceType="module"
  body[0]: FunctionDeclaration[0,65]
    id: Identifier[9,10] name="k"
    params: Identifier[11,12] name="c"
    body: BlockStatement[13,65]
      body[0]: ExpressionStatement[14,33]
        expression: CallExpression[14,32]
          callee: ConditionalExpression[15,26]
            test: Identifier[15,16] name="c"
            consequent: Identifier[17,21] name="eval"
            alternate: Identifier[22,26] name="eval"
          arguments: Literal[28,31] value="x" raw="\"x\""
      body[1]: ExpressionStatement[33,50]
        expression: CallExpression[33,49]
          callee: ConditionalExpression[34,43]
            test: Identifier[34,35] name="c"
            consequent: MemberExpression[36,39]
              object: Identifier[36,37] name="o"
              property: Identifier[38,39] name="f"
            alternate: MemberExpression[40,43]
              object: Identifier[40,41] name="o"
              property: Identifier[42,43] name="f"
          arguments: Literal[45,48] value="y" raw="\"y\""
      body[2]: ExpressionStatement[50,64]
        expression: TaggedTemplateExpression[50,64]
          tag: ConditionalExpression[51,60]
            test: Identifier[51,52] name="c"
            consequent: MemberExpression[53,56]
              object: Identifier[53,54] name="o"
              property: Identifier[55,56] name="f"
            alternate: MemberExpression[57,60]
              object: Identifier[57,58] name="o"
              property: Identifier[59,60] name="f"
          quasi: TemplateLiteral[61,64]
            quasis: TemplateElement[62,63] value={"raw":"y","cooked":"y"} tail
  body[1]: ExpressionStatement[65,86]
    expression: CallExpression[65,85]
      callee: ConditionalExpression[66,79]
        test: CallExpression[66,69]
          callee: Identifier[66,67] name="c"
        consequent: Identifier[70,74] name="eval"
        alternate: Identifier[75,79] name="eval"
      arguments: Literal[81,84] value="x" raw="\"x\""
  body[2]: ExpressionStatement[86,107]
    expression: CallExpression[86,106]
      callee: ConditionalExpression[87,102]
        test: Identifier[87,88] name="c"
        consequent: MemberExpression[89,95] computed
          object: Identifier[89,90] name="o"
          property: CallExpression[91,94]
            callee: Identifier[91,92] name="f"
        alternate: MemberExpression[96,102] computed
          object: Identifier[96,97] name="o"
          property: CallExpression[98,101]
            callee: Identifier[98,99] name="f"
      arguments: Literal[104,105] value=1 raw="1"
  body[3]: ExpressionStatement[107,123]
    expression: ChainExpression[107,123]
      expression: CallExpression[107,123] optional
        callee: ConditionalExpression[108,117]
          test: Identifier[108,109] name="c"
          consequent: MemberExpression[110,113]
            object: Identifier[110,111] name="o"
            property: Identifier[112,113] name="f"
          alternate: MemberExpression[114,117]
            object: Identifier[114,115] name="o"
            property: Identifier[116,117] name="f"
        arguments: Literal[121,122] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function k(c) {
  (c ? eval : eval)("x");
  (c ? o.f : o.f)("y");
  (c ? o.f : o.f)`y`;
}
(c() ? eval : eval)("x");
(c ? o[f()] : o[f()])(1);
(c ? o.f : o.f)?.(1);
```

## prints {"mode":"minify"}: code

```
function k(c){(c?eval:eval)("x");(c?o.f:o.f)("y");(c?o.f:o.f)`y`}(c()?eval:eval)("x");(c?o[f()]:o[f()])(1);(c?o.f:o.f)?.(1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function k(f){(0,eval)("x"),(0,o.f)("y"),(0,o.f)`y`}(c(),eval)("x"),(c,o[f()])(1),(c,o.f)?.(1);
```

## prints {"mode":"copy"}: code

```
function k(c){(c?eval:eval)("x");(c?o.f:o.f)("y");(c?o.f:o.f)`y`}(c()?eval:eval)("x");(c?o[f()]:o[f()])(1);(c?o.f:o.f)?.(1)
```
