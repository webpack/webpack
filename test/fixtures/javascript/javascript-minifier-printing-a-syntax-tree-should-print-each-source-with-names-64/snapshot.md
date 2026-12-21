## tokenizes: tokens

```
([0,1] name[1,2] ?[3,4] name[5,6] :[7,8] name[9,10] )[10,11] `[11,12] template[12,13] `[13,14] ;[14,15] ([16,17] name[17,18] ,[18,19] name[20,21] )[21,22] `[22,23] template[23,24] `[24,25] ;[25,26] ([27,28] +/-[28,29] name[29,30] )[30,31] `[31,32] template[32,33] `[33,34] ;[34,35] ([36,37] ([37,38] )[38,39] =>[40,42] num[43,44] )[44,45] `[45,46] template[46,47] `[47,48] ;[48,49] ([50,51] function[51,59] ([60,61] )[61,62] {[63,64] }[64,65] )[65,66] `[66,67] template[67,68] `[68,69] ;[69,70] ([71,72] {[72,73] }[73,74] )[74,75] .[75,76] name[76,77] `[77,78] template[78,79] `[79,80] ;[80,81] ([82,83] {[83,84] }[84,85] .[85,86] name[86,87] )[87,88] `[88,89] template[89,90] `[90,91] ;[91,92] name[93,94] .[94,95] name[95,96] `[96,97] template[97,98] `[98,99] ;[99,100] name[101,102] [[102,103] name[103,104] ][104,105] `[105,106] template[106,107] `[107,108] ;[108,109] ([110,111] name[111,112] +/-[113,114] name[115,116] )[116,117] `[117,118] template[118,119] `[119,120] ;[120,121] ([122,123] name[123,124] =[125,126] name[127,128] )[128,129] `[129,130] template[130,131] `[131,132] ;[132,133] ([134,135] new[135,138] name[139,140] ([140,141] )[141,142] )[142,143] `[143,144] template[144,145] `[145,146] ;[146,147] name[148,149] ([149,150] )[150,151] `[151,152] template[152,153] `[153,154] ;[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: TaggedTemplateExpression[0,14]
      tag: ConditionalExpression[1,10]
        test: Identifier[1,2] name="a"
        consequent: Identifier[5,6] name="b"
        alternate: Identifier[9,10] name="c"
      quasi: TemplateLiteral[11,14]
        quasis: TemplateElement[12,13] value={"raw":"x","cooked":"x"} tail
  body[1]: ExpressionStatement[16,26]
    expression: TaggedTemplateExpression[16,25]
      tag: SequenceExpression[17,21]
        expressions[0]: Identifier[17,18] name="a"
        expressions[1]: Identifier[20,21] name="b"
      quasi: TemplateLiteral[22,25]
        quasis: TemplateElement[23,24] value={"raw":"x","cooked":"x"} tail
  body[2]: ExpressionStatement[27,35]
    expression: TaggedTemplateExpression[27,34]
      tag: UnaryExpression[28,30] prefix operator="-"
        argument: Identifier[29,30] name="a"
      quasi: TemplateLiteral[31,34]
        quasis: TemplateElement[32,33] value={"raw":"x","cooked":"x"} tail
  body[3]: ExpressionStatement[36,49]
    expression: TaggedTemplateExpression[36,48]
      tag: ArrowFunctionExpression[37,44] expression
        body: Literal[43,44] value=1 raw="1"
      quasi: TemplateLiteral[45,48]
        quasis: TemplateElement[46,47] value={"raw":"x","cooked":"x"} tail
  body[4]: ExpressionStatement[50,70]
    expression: TaggedTemplateExpression[50,69]
      tag: FunctionExpression[51,65]
        body: BlockStatement[63,65]
      quasi: TemplateLiteral[66,69]
        quasis: TemplateElement[67,68] value={"raw":"x","cooked":"x"} tail
  body[5]: ExpressionStatement[71,81]
    expression: TaggedTemplateExpression[71,80]
      tag: MemberExpression[71,77]
        object: ObjectExpression[72,74]
        property: Identifier[76,77] name="a"
      quasi: TemplateLiteral[77,80]
        quasis: TemplateElement[78,79] value={"raw":"x","cooked":"x"} tail
  body[6]: ExpressionStatement[82,92]
    expression: TaggedTemplateExpression[82,91]
      tag: MemberExpression[83,87]
        object: ObjectExpression[83,85]
        property: Identifier[86,87] name="a"
      quasi: TemplateLiteral[88,91]
        quasis: TemplateElement[89,90] value={"raw":"x","cooked":"x"} tail
  body[7]: ExpressionStatement[93,100]
    expression: TaggedTemplateExpression[93,99]
      tag: MemberExpression[93,96]
        object: Identifier[93,94] name="a"
        property: Identifier[95,96] name="b"
      quasi: TemplateLiteral[96,99]
        quasis: TemplateElement[97,98] value={"raw":"x","cooked":"x"} tail
  body[8]: ExpressionStatement[101,109]
    expression: TaggedTemplateExpression[101,108]
      tag: MemberExpression[101,105] computed
        object: Identifier[101,102] name="a"
        property: Identifier[103,104] name="b"
      quasi: TemplateLiteral[105,108]
        quasis: TemplateElement[106,107] value={"raw":"x","cooked":"x"} tail
  body[9]: ExpressionStatement[110,121]
    expression: TaggedTemplateExpression[110,120]
      tag: BinaryExpression[111,116] operator="+"
        left: Identifier[111,112] name="a"
        right: Identifier[115,116] name="b"
      quasi: TemplateLiteral[117,120]
        quasis: TemplateElement[118,119] value={"raw":"x","cooked":"x"} tail
  body[10]: ExpressionStatement[122,133]
    expression: TaggedTemplateExpression[122,132]
      tag: AssignmentExpression[123,128] operator="="
        left: Identifier[123,124] name="a"
        right: Identifier[127,128] name="b"
      quasi: TemplateLiteral[129,132]
        quasis: TemplateElement[130,131] value={"raw":"x","cooked":"x"} tail
  body[11]: ExpressionStatement[134,147]
    expression: TaggedTemplateExpression[134,146]
      tag: NewExpression[135,142]
        callee: Identifier[139,140] name="A"
      quasi: TemplateLiteral[143,146]
        quasis: TemplateElement[144,145] value={"raw":"x","cooked":"x"} tail
  body[12]: ExpressionStatement[148,155]
    expression: TaggedTemplateExpression[148,154]
      tag: CallExpression[148,151]
        callee: Identifier[148,149] name="a"
      quasi: TemplateLiteral[151,154]
        quasis: TemplateElement[152,153] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
(a ? b : c)`x`;
(a, b)`x`;
(-a)`x`;
(() => 1)`x`;
(function () {})`x`;
({}).a`x`;
({}).a`x`;
a.b`x`;
a[b]`x`;
(a + b)`x`;
(a = b)`x`;
(new A())`x`;
a()`x`;
```

## prints {"mode":"minify"}: code

```
(a?b:c)`x`;(a,b)`x`;(-a)`x`;(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`;a[b]`x`;(a+b)`x`;(a=b)`x`;(new A)`x`;a()`x`;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`
a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
(a?b:c)`x`,(a,b)`x`,(-a)`x`,(()=>1)`x`;(function(){})`x`;({}).a`x`;({}).a`x`;a.b`x`,a[b]`x`,(a+b)`x`,(a=b)`x`,(new A)`x`,a()`x`;
```

## prints {"mode":"copy"}: code

```
(a ? b : c)`x`; (a, b)`x`; (-a)`x`; (() => 1)`x`; (function () {})`x`; ({}).a`x`; ({}.a)`x`; a.b`x`; a[b]`x`; (a + b)`x`; (a = b)`x`; (new A())`x`; a()`x`;
```
