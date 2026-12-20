## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] ([6,7] name[7,8] ?[8,9] name[9,12] :[12,13] name[13,16] )[16,17] ([17,18] string[18,21|19,20]="x" )[21,22] ;[22,23] ([23,24] name[24,25] ([25,26] )[26,27] ?[27,28] name[28,31] :[31,32] name[32,35] )[35,36] ([36,37] string[37,40|38,39]="y" )[40,41] ;[41,42] ([42,43] name[43,44] ?[44,45] name[45,49] :[49,50] name[50,54] )[54,55] ([55,56] string[56,59|57,58]="z" )[59,60] ;[60,61] ([61,62] name[62,63] ?[63,64] name[64,65] .[65,66] name[66,67] :[67,68] name[68,69] .[69,70] name[70,71] )[71,72] ([72,73] string[73,76|74,75]="w" )[76,77] ;[77,78] ([78,79] name[79,80] ?[80,81] name[81,84] :[84,85] name[85,88] )[88,89] `[89,90] template[90,91] `[91,92] ;[92,93] ([93,94] name[94,95] ([95,96] )[96,97] ?[97,98] name[98,101] :[101,102] name[102,105] )[105,106] `[106,107] template[107,108] `[108,109] ;[109,110] new[110,113] ([113,114] name[114,115] ?[115,116] name[116,117] :[117,118] name[118,119] )[119,120] ;[120,121] ([121,122] name[122,123] ?[123,124] name[124,125] :[125,126] name[126,127] )[127,128] `[128,129] template[129,130] `[130,131] end=131
```

## parses: tree

```
Program[0,131] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="c"
  body[1]: ExpressionStatement[6,23]
    expression: CallExpression[6,22]
      callee: ConditionalExpression[7,16]
        test: Identifier[7,8] name="c"
        consequent: Identifier[9,12] name="foo"
        alternate: Identifier[13,16] name="foo"
      arguments: Literal[18,21] value="x" raw="\"x\""
  body[2]: ExpressionStatement[23,42]
    expression: CallExpression[23,41]
      callee: ConditionalExpression[24,35]
        test: CallExpression[24,27]
          callee: Identifier[24,25] name="c"
        consequent: Identifier[28,31] name="foo"
        alternate: Identifier[32,35] name="foo"
      arguments: Literal[37,40] value="y" raw="\"y\""
  body[3]: ExpressionStatement[42,61]
    expression: CallExpression[42,60]
      callee: ConditionalExpression[43,54]
        test: Identifier[43,44] name="c"
        consequent: Identifier[45,49] name="eval"
        alternate: Identifier[50,54] name="eval"
      arguments: Literal[56,59] value="z" raw="\"z\""
  body[4]: ExpressionStatement[61,78]
    expression: CallExpression[61,77]
      callee: ConditionalExpression[62,71]
        test: Identifier[62,63] name="c"
        consequent: MemberExpression[64,67]
          object: Identifier[64,65] name="o"
          property: Identifier[66,67] name="f"
        alternate: MemberExpression[68,71]
          object: Identifier[68,69] name="o"
          property: Identifier[70,71] name="f"
      arguments: Literal[73,76] value="w" raw="\"w\""
  body[5]: ExpressionStatement[78,93]
    expression: TaggedTemplateExpression[78,92]
      tag: ConditionalExpression[79,88]
        test: Identifier[79,80] name="c"
        consequent: Identifier[81,84] name="foo"
        alternate: Identifier[85,88] name="foo"
      quasi: TemplateLiteral[89,92]
        quasis: TemplateElement[90,91] value={"raw":"t","cooked":"t"} tail
  body[6]: ExpressionStatement[93,110]
    expression: TaggedTemplateExpression[93,109]
      tag: ConditionalExpression[94,105]
        test: CallExpression[94,97]
          callee: Identifier[94,95] name="c"
        consequent: Identifier[98,101] name="foo"
        alternate: Identifier[102,105] name="foo"
      quasi: TemplateLiteral[106,109]
        quasis: TemplateElement[107,108] value={"raw":"v","cooked":"v"} tail
  body[7]: ExpressionStatement[110,121]
    expression: NewExpression[110,120]
      callee: ConditionalExpression[114,119]
        test: Identifier[114,115] name="c"
        consequent: Identifier[116,117] name="F"
        alternate: Identifier[118,119] name="F"
  body[8]: ExpressionStatement[121,131]
    expression: TaggedTemplateExpression[121,131]
      tag: ConditionalExpression[122,127]
        test: Identifier[122,123] name="c"
        consequent: Identifier[124,125] name="a"
        alternate: Identifier[126,127] name="b"
      quasi: TemplateLiteral[128,131]
        quasis: TemplateElement[129,130] value={"raw":"u","cooked":"u"} tail
```

## prints {"mode":"beautify"}: code

```
var c;
(c ? foo : foo)("x");
(c() ? foo : foo)("y");
(c ? eval : eval)("z");
(c ? o.f : o.f)("w");
(c ? foo : foo)`t`;
(c() ? foo : foo)`v`;
new (c ? F : F)();
(c ? a : b)`u`;
```

## prints {"mode":"minify"}: code

```
var c;(c?foo:foo)("x");(c()?foo:foo)("y");(c?eval:eval)("z");(c?o.f:o.f)("w");(c?foo:foo)`t`;(c()?foo:foo)`v`;new(c?F:F);(c?a:b)`u`;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
var c;foo("x"),(c(),foo)("y"),(0,eval)("z"),(0,o.f)("w"),foo`t`,(c(),foo)`v`,new(c?F:F),(c?a:b)`u`;
```

## prints {"mode":"copy"}: code

```
var c;(c?foo:foo)("x");(c()?foo:foo)("y");(c?eval:eval)("z");(c?o.f:o.f)("w");(c?foo:foo)`t`;(c()?foo:foo)`v`;new(c?F:F);(c?a:b)`u`
```
