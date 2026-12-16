## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] name[3,6] )[6,7] ([7,8] )[8,9] ;[9,10] ([10,11] num[11,12] ,[12,13] name[13,16] )[16,17] `[17,18] template[18,18] `[18,19] ;[19,20] ([20,21] num[21,22] ,[22,23] name[23,26] )[26,27] ?.[27,29] ([29,30] )[30,31] ;[31,32] ([32,33] !/~[33,34] num[34,35] ,[35,36] name[36,37] .[37,38] name[38,39] )[39,40] ([40,41] )[41,42] ;[42,43] ([43,44] num[44,45] ,[45,46] num[46,47] ,[47,48] name[48,49] .[49,50] name[50,51] )[51,52] ([52,53] )[53,54] ;[54,55] ([55,56] num[56,57] ,[57,58] name[58,59] .[59,60] name[60,61] )[61,62] ([62,63] )[63,64] ;[64,65] ([65,66] num[66,67] ,[67,68] name[68,72] )[72,73] ([73,74] )[74,75] ;[75,76] typeof[76,82] ([82,83] num[83,84] ,[84,85] name[85,88] )[88,89] ;[89,90] ([90,91] name[91,92] ([92,93] )[93,94] ,[94,95] name[95,98] )[98,99] `[99,100] template[100,100] `[100,101] ;[101,102] ([102,103] function[103,111] ([111,112] )[112,113] {[113,114] }[114,115] ,[115,116] name[116,119] )[119,120] `[120,121] template[121,121] `[121,122] ;[122,123] ([123,124] name[124,125] ([125,126] )[126,127] ,[127,128] name[128,129] .[129,130] name[130,131] )[131,132] ([132,133] )[133,134] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: SequenceExpression[1,6]
        expressions[0]: Literal[1,2] value=0 raw="0"
        expressions[1]: Identifier[3,6] name="foo"
  body[1]: ExpressionStatement[10,20]
    expression: TaggedTemplateExpression[10,19]
      tag: SequenceExpression[11,16]
        expressions[0]: Literal[11,12] value=0 raw="0"
        expressions[1]: Identifier[13,16] name="foo"
      quasi: TemplateLiteral[17,19]
        quasis: TemplateElement[18,18] value={"raw":"","cooked":""} tail
  body[2]: ExpressionStatement[20,32]
    expression: ChainExpression[20,31]
      expression: CallExpression[20,31] optional
        callee: SequenceExpression[21,26]
          expressions[0]: Literal[21,22] value=0 raw="0"
          expressions[1]: Identifier[23,26] name="foo"
  body[3]: ExpressionStatement[32,43]
    expression: CallExpression[32,42]
      callee: SequenceExpression[33,39]
        expressions[0]: UnaryExpression[33,35] prefix operator="!"
          argument: Literal[34,35] value=0 raw="0"
        expressions[1]: MemberExpression[36,39]
          object: Identifier[36,37] name="a"
          property: Identifier[38,39] name="b"
  body[4]: ExpressionStatement[43,55]
    expression: CallExpression[43,54]
      callee: SequenceExpression[44,51]
        expressions[0]: Literal[44,45] value=1 raw="1"
        expressions[1]: Literal[46,47] value=2 raw="2"
        expressions[2]: MemberExpression[48,51]
          object: Identifier[48,49] name="a"
          property: Identifier[50,51] name="b"
  body[5]: ExpressionStatement[55,65]
    expression: CallExpression[55,64]
      callee: SequenceExpression[56,61]
        expressions[0]: Literal[56,57] value=0 raw="0"
        expressions[1]: MemberExpression[58,61]
          object: Identifier[58,59] name="a"
          property: Identifier[60,61] name="b"
  body[6]: ExpressionStatement[65,76]
    expression: CallExpression[65,75]
      callee: SequenceExpression[66,72]
        expressions[0]: Literal[66,67] value=0 raw="0"
        expressions[1]: Identifier[68,72] name="eval"
  body[7]: ExpressionStatement[76,90]
    expression: UnaryExpression[76,89] prefix operator="typeof"
      argument: SequenceExpression[83,88]
        expressions[0]: Literal[83,84] value=0 raw="0"
        expressions[1]: Identifier[85,88] name="foo"
  body[8]: ExpressionStatement[90,102]
    expression: TaggedTemplateExpression[90,101]
      tag: SequenceExpression[91,98]
        expressions[0]: CallExpression[91,94]
          callee: Identifier[91,92] name="x"
        expressions[1]: Identifier[95,98] name="foo"
      quasi: TemplateLiteral[99,101]
        quasis: TemplateElement[100,100] value={"raw":"","cooked":""} tail
  body[9]: ExpressionStatement[102,123]
    expression: TaggedTemplateExpression[102,122]
      tag: SequenceExpression[103,119]
        expressions[0]: FunctionExpression[103,115]
          body: BlockStatement[113,115]
        expressions[1]: Identifier[116,119] name="foo"
      quasi: TemplateLiteral[120,122]
        quasis: TemplateElement[121,121] value={"raw":"","cooked":""} tail
  body[10]: ExpressionStatement[123,134]
    expression: CallExpression[123,134]
      callee: SequenceExpression[124,131]
        expressions[0]: CallExpression[124,127]
          callee: Identifier[124,125] name="x"
        expressions[1]: MemberExpression[128,131]
          object: Identifier[128,129] name="a"
          property: Identifier[130,131] name="b"
```

## prints {"mode":"beautify"}: code

```
(0, foo)();
(0, foo)``;
(0, foo)?.();
(!0, a.b)();
(1, 2, a.b)();
(0, a.b)();
(0, eval)();
typeof (0, foo);
(x(), foo)``;
(function () {}, foo)``;
(x(), a.b)();
```

## prints {"mode":"minify"}: code

```
(0,foo)();(0,foo)``;(0,foo)?.();(!0,a.b)();(1,2,a.b)();(0,a.b)();(0,eval)();typeof(0,foo);(x(),foo)``;(function(){},foo)``;(x(),a.b)();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
foo(),foo``,foo?.(),(0,a.b)(),(0,a.b)(),(0,a.b)(),(0,eval)(),foo,(x(),foo)``,foo``,(x(),a.b)();
```

## prints {"mode":"copy"}: code

```
(0,foo)();(0,foo)``;(0,foo)?.();(!0,a.b)();(1,2,a.b)();(0,a.b)();(0,eval)();typeof(0,foo);(x(),foo)``;(function(){},foo)``;(x(),a.b)()
```
