## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] `[5,6] template[6,6] ${[6,8] name[8,9] ([9,10] )[10,11] }[11,12] template[12,12] ${[12,14] name[14,15] ([15,16] )[16,17] }[17,18] template[18,18] `[18,19] ;[19,20] else[20,24] name[25,26] ([26,27] )[27,28] ;[28,29] if[29,31] ([31,32] name[32,33] )[33,34] `[34,35] template[35,35] ${[35,37] name[37,38] ([38,39] )[39,40] }[40,41] template[41,41] ${[41,43] num[43,44] }[44,45] template[45,45] `[45,46] ;[46,47] else[47,51] name[52,53] ([53,54] )[54,55] ;[55,56] ([56,57] function[57,65] ([65,66] )[66,67] {[67,68] if[68,70] ([70,71] name[71,72] )[72,73] return[73,79] ;[79,80] `[80,81] template[81,81] ${[81,83] name[83,84] ([84,85] )[85,86] }[86,87] template[87,87] ${[87,89] name[89,90] ([90,91] )[91,92] }[92,93] template[93,93] `[93,94] }[94,95] )[95,96] ([96,97] )[97,98] ;[98,99] ([99,100] function[100,108] ([108,109] )[109,110] {[110,111] if[111,113] ([113,114] name[114,115] )[115,116] return[116,122] ;[122,123] `[123,124] template[124,124] ${[124,126] name[126,127] ([127,128] )[128,129] }[129,130] template[130,130] ${[130,132] num[132,133] }[133,134] template[134,134] `[134,135] }[135,136] )[136,137] ([137,138] )[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: IfStatement[0,29]
    test: Identifier[3,4] name="t"
    consequent: ExpressionStatement[5,20]
      expression: TemplateLiteral[5,19]
        quasis[0]: TemplateElement[6,6] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[18,18] value={"raw":"","cooked":""} tail
        expressions[0]: CallExpression[8,11]
          callee: Identifier[8,9] name="a"
        expressions[1]: CallExpression[14,17]
          callee: Identifier[14,15] name="b"
    alternate: ExpressionStatement[25,29]
      expression: CallExpression[25,28]
        callee: Identifier[25,26] name="c"
  body[1]: IfStatement[29,56]
    test: Identifier[32,33] name="u"
    consequent: ExpressionStatement[34,47]
      expression: TemplateLiteral[34,46]
        quasis[0]: TemplateElement[35,35] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[41,41] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[45,45] value={"raw":"","cooked":""} tail
        expressions[0]: CallExpression[37,40]
          callee: Identifier[37,38] name="a"
        expressions[1]: Literal[43,44] value=1 raw="1"
    alternate: ExpressionStatement[52,56]
      expression: CallExpression[52,55]
        callee: Identifier[52,53] name="c"
  body[2]: ExpressionStatement[56,99]
    expression: CallExpression[56,98]
      callee: FunctionExpression[57,95]
        body: BlockStatement[67,95]
          body[0]: IfStatement[68,80]
            test: Identifier[71,72] name="t"
            consequent: ReturnStatement[73,80]
          body[1]: ExpressionStatement[80,94]
            expression: TemplateLiteral[80,94]
              quasis[0]: TemplateElement[81,81] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[87,87] value={"raw":"","cooked":""}
              quasis[2]: TemplateElement[93,93] value={"raw":"","cooked":""} tail
              expressions[0]: CallExpression[83,86]
                callee: Identifier[83,84] name="a"
              expressions[1]: CallExpression[89,92]
                callee: Identifier[89,90] name="b"
  body[3]: ExpressionStatement[99,139]
    expression: CallExpression[99,139]
      callee: FunctionExpression[100,136]
        body: BlockStatement[110,136]
          body[0]: IfStatement[111,123]
            test: Identifier[114,115] name="u"
            consequent: ReturnStatement[116,123]
          body[1]: ExpressionStatement[123,135]
            expression: TemplateLiteral[123,135]
              quasis[0]: TemplateElement[124,124] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[130,130] value={"raw":"","cooked":""}
              quasis[2]: TemplateElement[134,134] value={"raw":"","cooked":""} tail
              expressions[0]: CallExpression[126,129]
                callee: Identifier[126,127] name="a"
              expressions[1]: Literal[132,133] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
if (t) `${a()}${b()}`; else c();
if (u) `${a()}${1}`; else c();
(
  function () {
    if (t) return;
    `${a()}${b()}`;
  }
)();
(
  function () {
    if (u) return;
    `${a()}${1}`;
  }
)();
```

## prints {"mode":"minify"}: code

```
if(t)`${a()}${b()}`;else c();if(u)`${a()}${1}`;else c();(function(){if(t)return;`${a()}${b()}`})();(function(){if(u)return;`${a()}${1}`})();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
t?`${a()}${b()}`:c(),u?`${a()}`:c(),t||`${a()}${b()}`,u||`${a()}`;
```

## prints {"mode":"copy"}: code

```
if(t)`${a()}${b()}`;else c();if(u)`${a()}${1}`;else c();(function(){if(t)return;`${a()}${b()}`})();(function(){if(u)return;`${a()}${1}`})()
```
