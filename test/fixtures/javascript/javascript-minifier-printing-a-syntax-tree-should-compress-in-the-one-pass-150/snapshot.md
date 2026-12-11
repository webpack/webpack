## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] ([22,23] ([23,24] )[24,25] =>[26,28] name[29,30] .[30,31] name[31,32] =[33,34] name[35,36] )[36,37] ([37,38] )[38,39] ;[39,40] ([41,42] ([42,43] )[43,44] =>[45,47] ([48,49] {[49,50] name[51,52] :[52,53] name[54,55] ([55,56] )[56,57] }[58,59] )[59,60] )[60,61] ([61,62] )[62,63] ;[63,64] name[65,66] ([66,67] ([67,68] ([68,69] )[69,70] =>[71,73] name[74,75] +/-[76,77] name[78,79] )[79,80] ([80,81] )[81,82] )[82,83] ;[83,84] new[85,88] name[89,90] ([90,91] ([91,92] ([92,93] )[93,94] =>[95,97] name[98,99] +/-[100,101] name[102,103] )[103,104] ([104,105] )[105,106] )[106,107] ;[107,108] name[109,110] .[110,111] name[111,112] =[113,114] ([115,116] ([116,117] )[117,118] =>[119,121] name[122,123] *[124,125] name[126,127] )[127,128] ([128,129] )[129,130] ;[130,131] name[132,133] [[133,134] ([134,135] ([135,136] )[136,137] =>[138,140] name[141,142] +/-[143,144] name[145,146] )[146,147] ([147,148] )[148,149] ][149,150] =[151,152] num[153,154] ;[154,155] return[156,162] [[163,164] `[164,165] template[165,165] ${[165,167] ([167,168] ([168,169] )[169,170] =>[171,173] name[174,175] +/-[176,177] name[178,179] )[179,180] ([180,181] )[181,182] }[182,183] template[183,183] `[183,184] ,[184,185] ...[186,189] ([189,190] ([190,191] )[191,192] =>[193,195] [[196,197] name[197,198] ][198,199] )[199,200] ([200,201] )[201,202] ,[202,203] {[204,205] name[206,207] :[207,208] ([209,210] ([210,211] )[211,212] =>[213,215] name[216,217] +/-[218,219] name[220,221] )[221,222] ([222,223] )[223,224] ,[224,225] [[226,227] ([227,228] ([228,229] )[229,230] =>[231,233] name[234,235] |[236,237] name[238,239] )[239,240] ([240,241] )[241,242] ][242,243] :[243,244] num[245,246] }[247,248] ,[248,249] ([250,251] ([251,252] )[252,253] =>[254,256] string[257,260|258,259]="s" )[260,261] ([261,262] )[262,263] ,[263,264] ([265,266] ([266,267] )[267,268] =>[269,271] `[272,273] template[273,274] ${[274,276] name[276,277] }[277,278] template[278,278] `[278,279] )[279,280] ([280,281] )[281,282] ,[282,283] ([284,285] ([285,286] )[286,287] =>[288,290] +/-[291,292] name[292,293] )[293,294] ([294,295] )[295,296] ][296,297] }[298,299] end=299
```

## parses: tree

```
Program[0,299] sourceType="module"
  body: FunctionDeclaration[0,299]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="o"
    body: BlockStatement[20,299]
      body[0]: ExpressionStatement[22,40]
        expression: CallExpression[22,39]
          callee: ArrowFunctionExpression[23,36] expression
            body: AssignmentExpression[29,36] operator="="
              left: MemberExpression[29,32]
                object: Identifier[29,30] name="o"
                property: Identifier[31,32] name="x"
              right: Identifier[35,36] name="b"
      body[1]: ExpressionStatement[41,64]
        expression: CallExpression[41,63]
          callee: ArrowFunctionExpression[42,60] expression
            body: ObjectExpression[49,59]
              properties: Property[51,57] kind="init"
                key: Identifier[51,52] name="a"
                value: CallExpression[54,57]
                  callee: Identifier[54,55] name="g"
      body[2]: ExpressionStatement[65,84]
        expression: CallExpression[65,83]
          callee: Identifier[65,66] name="g"
          arguments: CallExpression[67,82]
            callee: ArrowFunctionExpression[68,79] expression
              body: BinaryExpression[74,79] operator="+"
                left: Identifier[74,75] name="a"
                right: Identifier[78,79] name="b"
      body[3]: ExpressionStatement[85,108]
        expression: NewExpression[85,107]
          callee: Identifier[89,90] name="G"
          arguments: CallExpression[91,106]
            callee: ArrowFunctionExpression[92,103] expression
              body: BinaryExpression[98,103] operator="-"
                left: Identifier[98,99] name="a"
                right: Identifier[102,103] name="b"
      body[4]: ExpressionStatement[109,131]
        expression: AssignmentExpression[109,130] operator="="
          left: MemberExpression[109,112]
            object: Identifier[109,110] name="o"
            property: Identifier[111,112] name="y"
          right: CallExpression[115,130]
            callee: ArrowFunctionExpression[116,127] expression
              body: BinaryExpression[122,127] operator="*"
                left: Identifier[122,123] name="a"
                right: Identifier[126,127] name="b"
      body[5]: ExpressionStatement[132,155]
        expression: AssignmentExpression[132,154] operator="="
          left: MemberExpression[132,150] computed
            object: Identifier[132,133] name="o"
            property: CallExpression[134,149]
              callee: ArrowFunctionExpression[135,146] expression
                body: BinaryExpression[141,146] operator="+"
                  left: Identifier[141,142] name="a"
                  right: Identifier[145,146] name="b"
          right: Literal[153,154] value=1 raw="1"
      body[6]: ReturnStatement[156,297]
        argument: ArrayExpression[163,297]
          elements[0]: TemplateLiteral[164,184]
            quasis[0]: TemplateElement[165,165] value={"raw":"","cooked":""}
            quasis[1]: TemplateElement[183,183] value={"raw":"","cooked":""} tail
            expressions: CallExpression[167,182]
              callee: ArrowFunctionExpression[168,179] expression
                body: BinaryExpression[174,179] operator="+"
                  left: Identifier[174,175] name="a"
                  right: Identifier[178,179] name="b"
          elements[1]: SpreadElement[186,202]
            argument: CallExpression[189,202]
              callee: ArrowFunctionExpression[190,199] expression
                body: ArrayExpression[196,199]
                  elements: Identifier[197,198] name="a"
          elements[2]: ObjectExpression[204,248]
            properties[0]: Property[206,224] kind="init"
              key: Identifier[206,207] name="p"
              value: CallExpression[209,224]
                callee: ArrowFunctionExpression[210,221] expression
                  body: BinaryExpression[216,221] operator="+"
                    left: Identifier[216,217] name="a"
                    right: Identifier[220,221] name="b"
            properties[1]: Property[226,246] computed kind="init"
              key: CallExpression[227,242]
                callee: ArrowFunctionExpression[228,239] expression
                  body: BinaryExpression[234,239] operator="|"
                    left: Identifier[234,235] name="a"
                    right: Identifier[238,239] name="b"
              value: Literal[245,246] value=1 raw="1"
          elements[3]: CallExpression[250,263]
            callee: ArrowFunctionExpression[251,260] expression
              body: Literal[257,260] value="s" raw="\"s\""
          elements[4]: CallExpression[265,282]
            callee: ArrowFunctionExpression[266,279] expression
              body: TemplateLiteral[272,279]
                quasis[0]: TemplateElement[273,274] value={"raw":"t","cooked":"t"}
                quasis[1]: TemplateElement[278,278] value={"raw":"","cooked":""} tail
                expressions: Identifier[276,277] name="a"
          elements[5]: CallExpression[284,296]
            callee: ArrowFunctionExpression[285,293] expression
              body: UnaryExpression[291,293] prefix operator="-"
                argument: Identifier[292,293] name="a"
```

## prints {"mode":"beautify"}: code

```
function f(a, b, o) {
  (() => o.x = b)();
  (() => ({ a: g() }))();
  g((() => a + b)());
  new G((() => a - b)());
  o.y = (() => a * b)();
  o[(() => a + b)()] = 1;
  return [
    `${(() => a + b)()}`,
    ...(() => [a])(),
    { p: (() => a + b)(), [(() => a | b)()]: 1 },
    (() => "s")(),
    (() => `t${a}`)(),
    (() => -a)()
  ];
}
```

## prints {"mode":"minify"}: code

```
function f(a,b,o){(()=>o.x=b)();(()=>({a:g()}))();g((()=>a+b)());new G((()=>a-b)());o.y=(()=>a*b)();o[(()=>a+b)()]=1;return[`${(()=>a+b)()}`,...(()=>[a])(),{p:(()=>a+b)(),[(()=>a|b)()]:1},(()=>"s")(),(()=>`t${a}`)(),(()=>-a)()]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b,o){o.x=b;({a:g()});g(a+b),new G(a-b),o.y=a*b,o[a+b]=1;return[`${a+b}`,...[a],{p:a+b,[a|b]:1},"s",`t${a}`,-a]}
```

## prints {"mode":"copy"}: code

```
function f(a, b, o) { (() => o.x = b)(); (() => ({ a: g() }))(); g((() => a + b)()); new G((() => a - b)()); o.y = (() => a * b)(); o[(() => a + b)()] = 1; return [`${(() => a + b)()}`, ...(() => [a])(), { p: (() => a + b)(), [(() => a | b)()]: 1 }, (() => "s")(), (() => `t${a}`)(), (() => -a)()] }
```
