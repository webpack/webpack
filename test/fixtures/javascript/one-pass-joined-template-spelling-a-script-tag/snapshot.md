## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,14] ([14,15] name[15,19] .[19,20] name[20,26] ([26,27] )[27,28] </>/<=/>=[29,30] num[31,32] ?[33,34] num[35,36] :[37,38] num[39,40] )[40,41] ;[41,42] name[43,50] .[50,51] name[51,54] ([54,55] `[55,56] template[56,56] ${[56,58] name[58,59] }[59,60] template[60,62] `[62,63] +/-[64,65] `[66,67] template[67,74] `[74,75] ,[75,76] `[77,78] template[78,78] ${[78,80] name[80,81] }[81,82] template[82,87] `[87,88] +/-[89,90] `[91,92] template[92,96] `[96,97] ,[97,98] `[99,100] template[100,100] ${[100,102] name[102,103] }[103,104] template[104,106] `[106,107] +/-[108,109] string[110,119|111,118]="script>" )[119,120] ;[120,121] name[122,129] .[129,130] name[130,133] ([133,134] `[134,135] template[135,135] ${[135,137] name[137,138] }[138,139] template[139,142] `[142,143] +/-[144,145] `[146,147] template[147,148] `[148,149] ,[149,150] `[151,152] template[152,152] ${[152,154] name[154,155] }[155,156] template[156,157] `[157,158] +/-[159,160] `[161,162] template[162,163] `[163,164] )[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] `[179,180] template[180,185] ${[185,187] `[187,188] template[188,192] ${[192,194] name[194,195] }[195,196] template[196,196] `[196,197] }[197,198] template[198,198] `[198,199] ,[199,200] `[201,202] template[202,204] ${[204,206] `[206,207] template[207,209] ${[209,211] name[211,212] }[212,213] template[213,213] `[213,214] }[214,215] template[215,215] `[215,216] ,[216,217] `[218,219] template[219,220] ${[220,222] `[222,223] template[223,224] ${[224,226] name[226,227] }[227,228] template[228,228] `[228,229] }[229,230] template[230,231] `[231,232] )[232,233] ;[233,234] end=235
```

## parses: tree

```
Program[0,235] sourceType="module"
  body[0]: VariableDeclaration[0,42] kind="var"
    declarations: VariableDeclarator[4,41]
      id: Identifier[4,5] name="x"
      init: CallExpression[8,41]
        callee: Identifier[8,14] name="String"
        arguments: ConditionalExpression[15,40]
          test: BinaryExpression[15,32] operator="<"
            left: CallExpression[15,28]
              callee: MemberExpression[15,26]
                object: Identifier[15,19] name="Math"
                property: Identifier[20,26] name="random"
            right: Literal[31,32] value=2 raw="2"
          consequent: Literal[35,36] value=1 raw="1"
          alternate: Literal[39,40] value=0 raw="0"
  body[1]: ExpressionStatement[43,121]
    expression: CallExpression[43,120]
      callee: MemberExpression[43,54]
        object: Identifier[43,50] name="console"
        property: Identifier[51,54] name="log"
      arguments[0]: BinaryExpression[55,75] operator="+"
        left: TemplateLiteral[55,63]
          quasis[0]: TemplateElement[56,56] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[60,62] value={"raw":"</","cooked":"</"} tail
          expressions: Identifier[58,59] name="x"
        right: TemplateLiteral[66,75]
          quasis: TemplateElement[67,74] value={"raw":"script>","cooked":"script>"} tail
      arguments[1]: BinaryExpression[77,97] operator="+"
        left: TemplateLiteral[77,88]
          quasis[0]: TemplateElement[78,78] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[82,87] value={"raw":"</scr","cooked":"</scr"} tail
          expressions: Identifier[80,81] name="x"
        right: TemplateLiteral[91,97]
          quasis: TemplateElement[92,96] value={"raw":"ipt>","cooked":"ipt>"} tail
      arguments[2]: BinaryExpression[99,119] operator="+"
        left: TemplateLiteral[99,107]
          quasis[0]: TemplateElement[100,100] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[104,106] value={"raw":"</","cooked":"</"} tail
          expressions: Identifier[102,103] name="x"
        right: Literal[110,119] value="script>" raw="\"script>\""
  body[2]: ExpressionStatement[122,166]
    expression: CallExpression[122,165]
      callee: MemberExpression[122,133]
        object: Identifier[122,129] name="console"
        property: Identifier[130,133] name="log"
      arguments[0]: BinaryExpression[134,149] operator="+"
        left: TemplateLiteral[134,143]
          quasis[0]: TemplateElement[135,135] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[139,142] value={"raw":"<!-","cooked":"<!-"} tail
          expressions: Identifier[137,138] name="x"
        right: TemplateLiteral[146,149]
          quasis: TemplateElement[147,148] value={"raw":"-","cooked":"-"} tail
      arguments[1]: BinaryExpression[151,164] operator="+"
        left: TemplateLiteral[151,158]
          quasis[0]: TemplateElement[152,152] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[156,157] value={"raw":"a","cooked":"a"} tail
          expressions: Identifier[154,155] name="x"
        right: TemplateLiteral[161,164]
          quasis: TemplateElement[162,163] value={"raw":"b","cooked":"b"} tail
  body[3]: ExpressionStatement[167,234]
    expression: CallExpression[167,233]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments[0]: TemplateLiteral[179,199]
        quasis[0]: TemplateElement[180,185] value={"raw":"</scr","cooked":"</scr"}
        quasis[1]: TemplateElement[198,198] value={"raw":"","cooked":""} tail
        expressions: TemplateLiteral[187,197]
          quasis[0]: TemplateElement[188,192] value={"raw":"ipt>","cooked":"ipt>"}
          quasis[1]: TemplateElement[196,196] value={"raw":"","cooked":""} tail
          expressions: Identifier[194,195] name="x"
      arguments[1]: TemplateLiteral[201,216]
        quasis[0]: TemplateElement[202,204] value={"raw":"<!","cooked":"<!"}
        quasis[1]: TemplateElement[215,215] value={"raw":"","cooked":""} tail
        expressions: TemplateLiteral[206,214]
          quasis[0]: TemplateElement[207,209] value={"raw":"--","cooked":"--"}
          quasis[1]: TemplateElement[213,213] value={"raw":"","cooked":""} tail
          expressions: Identifier[211,212] name="x"
      arguments[2]: TemplateLiteral[218,232]
        quasis[0]: TemplateElement[219,220] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[230,231] value={"raw":"c","cooked":"c"} tail
        expressions: TemplateLiteral[222,229]
          quasis[0]: TemplateElement[223,224] value={"raw":"b","cooked":"b"}
          quasis[1]: TemplateElement[228,228] value={"raw":"","cooked":""} tail
          expressions: Identifier[226,227] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = String(Math.random() < 2 ? 1 : 0);
console.log(`${x}</` + `script>`, `${x}</scr` + `ipt>`, `${x}</` + "script>");
console.log(`${x}<!-` + `-`, `${x}a` + `b`);
console.log(`</scr${`ipt>${x}`}`, `<!${`--${x}`}`, `a${`b${x}`}c`);
```

## prints {"mode":"minify"}: code

```
var x=String(Math.random()<2?1:0);console.log(`${x}</`+`script>`,`${x}</scr`+`ipt>`,`${x}</`+"script>");console.log(`${x}<!-`+`-`,`${x}a`+`b`);console.log(`</scr${`ipt>${x}`}`,`<!${`--${x}`}`,`a${`b${x}`}c`);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x=String(Math.random()<2?1:0);console.log(`${x}</`+`script>`,`${x}</scr`+`ipt>`,`${x}</`+"script>"),console.log(`${x}<!-`+`-`,`${x}ab`),console.log(`</scr${`ipt>${x}`}`,`<!${`--${x}`}`,`ab${x}c`);
```

## prints {"mode":"copy"}: code

```
var x = String(Math.random() < 2 ? 1 : 0);
console.log(`${x}</` + `script>`, `${x}</scr` + `ipt>`, `${x}</` + "script>");
console.log(`${x}<!-` + `-`, `${x}a` + `b`);
console.log(`</scr${`ipt>${x}`}`, `<!${`--${x}`}`, `a${`b${x}`}c`);

```
