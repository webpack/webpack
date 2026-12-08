## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,29] ([29,30] name[30,31] )[31,32] {[33,34] if[36,38] ([39,40] !/~[40,41] name[41,42] )[42,43] name[44,47] .[47,48] name[48,52] ([52,53] `[53,54] template[54,60]="line\n" ${[60,62] name[62,63] }[63,64] template[64,64] `[64,65] )[65,66] ;[66,67] if[69,71] ([72,73] !/~[73,74] name[74,75] )[75,76] name[77,80] .[80,81] name[81,85] ([85,86] `[86,87] template[87,92] ${[92,94] string[94,97|95,96]="}" }[97,98] template[98,98] `[98,99] ,[99,100] string[101,110|102,109]="q\"uote" )[110,111] ;[111,112] if[114,116] ([117,118] !/~[118,119] name[119,120] )[120,121] name[122,125] .[125,126] name[126,130] ([130,131] `[131,132] template[132,136] ${[136,138] name[138,139] /[140,141] num[142,143] }[143,144] template[144,144] `[144,145] )[145,146] ;[146,147] if[149,151] ([152,153] !/~[153,154] name[154,155] )[155,156] name[157,160] .[160,161] name[161,165] ([165,166] `[166,167] template[167,172] ${[172,174] `[174,175] template[175,180] ${[180,182] name[182,183] }[183,184] template[184,184] `[184,185] }[185,186] template[186,186] `[186,187] ,[187,188] `[189,190] template[190,190] ${[190,192] regexp[192,196|193,195]=/}`/ .[196,197] name[197,201] ([201,202] name[202,203] )[203,204] }[204,205] template[205,205] `[205,206] )[206,207] ;[207,208] }[209,210] function[211,219] name[220,223] ([223,224] )[224,225] {[226,227] return[229,235] num[236,237] ;[237,238] }[239,240] function[241,249] name[250,257] ([257,258] name[258,259] ,[259,260] name[261,262] )[262,263] {[264,265] if[267,269] ([270,271] name[271,274] `[274,275] template[275,275] ${[275,277] name[277,278] ++/--[278,280] /[281,282] name[283,284] }[284,285] template[285,285] `[285,286] ||[287,289] name[290,293] `[293,294] template[294,296] `[296,297] )[297,298] name[299,302] .[302,303] name[303,307] ([307,308] string[308,317|309,316]="divided" )[317,318] ;[318,319] }[320,321] name[322,328] ([328,329] num[329,330] )[330,331] ;[331,332] name[333,339] ([339,340] num[340,341] )[341,342] ;[342,343] name[344,351] ([351,352] num[352,353] ,[353,354] num[355,356] )[356,357] ;[357,358] name[359,366] .[366,367] name[367,370] ([370,371] name[371,375] .[375,376] name[376,385] ([385,386] name[386,389] )[389,390] )[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,210]
    id: Identifier[23,29] name="quoted"
    params: Identifier[30,31] name="a"
    body: BlockStatement[33,210]
      body[0]: IfStatement[36,67]
        test: UnaryExpression[40,42] prefix operator="!"
          argument: Identifier[41,42] name="a"
        consequent: ExpressionStatement[44,67]
          expression: CallExpression[44,66]
            callee: MemberExpression[44,52]
              object: Identifier[44,47] name="log"
              property: Identifier[48,52] name="push"
            arguments: TemplateLiteral[53,65]
              quasis[0]: TemplateElement[54,60] value={"raw":"line\\n","cooked":"line\n"}
              quasis[1]: TemplateElement[64,64] value={"raw":"","cooked":""} tail
              expressions: Identifier[62,63] name="a"
      body[1]: IfStatement[69,112]
        test: UnaryExpression[73,75] prefix operator="!"
          argument: Identifier[74,75] name="a"
        consequent: ExpressionStatement[77,112]
          expression: CallExpression[77,111]
            callee: MemberExpression[77,85]
              object: Identifier[77,80] name="log"
              property: Identifier[81,85] name="push"
            arguments[0]: TemplateLiteral[86,99]
              quasis[0]: TemplateElement[87,92] value={"raw":"brace","cooked":"brace"}
              quasis[1]: TemplateElement[98,98] value={"raw":"","cooked":""} tail
              expressions: Literal[94,97] value="}" raw="\"}\""
            arguments[1]: Literal[101,110] value="q\"uote" raw="\"q\\\"uote\""
      body[2]: IfStatement[114,147]
        test: UnaryExpression[118,120] prefix operator="!"
          argument: Identifier[119,120] name="a"
        consequent: ExpressionStatement[122,147]
          expression: CallExpression[122,146]
            callee: MemberExpression[122,130]
              object: Identifier[122,125] name="log"
              property: Identifier[126,130] name="push"
            arguments: TemplateLiteral[131,145]
              quasis[0]: TemplateElement[132,136] value={"raw":"half","cooked":"half"}
              quasis[1]: TemplateElement[144,144] value={"raw":"","cooked":""} tail
              expressions: BinaryExpression[138,143] operator="/"
                left: Identifier[138,139] name="a"
                right: Literal[142,143] value=2 raw="2"
      body[3]: IfStatement[149,208]
        test: UnaryExpression[153,155] prefix operator="!"
          argument: Identifier[154,155] name="a"
        consequent: ExpressionStatement[157,208]
          expression: CallExpression[157,207]
            callee: MemberExpression[157,165]
              object: Identifier[157,160] name="log"
              property: Identifier[161,165] name="push"
            arguments[0]: TemplateLiteral[166,187]
              quasis[0]: TemplateElement[167,172] value={"raw":"outer","cooked":"outer"}
              quasis[1]: TemplateElement[186,186] value={"raw":"","cooked":""} tail
              expressions: TemplateLiteral[174,185]
                quasis[0]: TemplateElement[175,180] value={"raw":"inner","cooked":"inner"}
                quasis[1]: TemplateElement[184,184] value={"raw":"","cooked":""} tail
                expressions: Identifier[182,183] name="a"
            arguments[1]: TemplateLiteral[189,206]
              quasis[0]: TemplateElement[190,190] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[205,205] value={"raw":"","cooked":""} tail
              expressions: CallExpression[192,204]
                callee: MemberExpression[192,201]
                  object: Literal[192,196] raw="/}`/"
                  property: Identifier[197,201] name="test"
                arguments: Identifier[202,203] name="a"
  body[2]: FunctionDeclaration[211,240]
    id: Identifier[220,223] name="tag"
    body: BlockStatement[226,240]
      body: ReturnStatement[229,238]
        argument: Literal[236,237] value=1 raw="1"
  body[3]: FunctionDeclaration[241,321]
    id: Identifier[250,257] name="divided"
    params[0]: Identifier[258,259] name="a"
    params[1]: Identifier[261,262] name="b"
    body: BlockStatement[264,321]
      body: IfStatement[267,319]
        test: LogicalExpression[271,297] operator="||"
          left: TaggedTemplateExpression[271,286]
            tag: Identifier[271,274] name="tag"
            quasi: TemplateLiteral[274,286]
              quasis[0]: TemplateElement[275,275] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[285,285] value={"raw":"","cooked":""} tail
              expressions: BinaryExpression[277,284] operator="/"
                left: UpdateExpression[277,280] operator="++"
                  argument: Identifier[277,278] name="a"
                right: Identifier[283,284] name="b"
          right: TaggedTemplateExpression[290,297]
            tag: Identifier[290,293] name="tag"
            quasi: TemplateLiteral[293,297]
              quasis: TemplateElement[294,296] value={"raw":"/}","cooked":"/}"} tail
        consequent: ExpressionStatement[299,319]
          expression: CallExpression[299,318]
            callee: MemberExpression[299,307]
              object: Identifier[299,302] name="log"
              property: Identifier[303,307] name="push"
            arguments: Literal[308,317] value="divided" raw="\"divided\""
  body[4]: ExpressionStatement[322,332]
    expression: CallExpression[322,331]
      callee: Identifier[322,328] name="quoted"
      arguments: Literal[329,330] value=0 raw="0"
  body[5]: ExpressionStatement[333,343]
    expression: CallExpression[333,342]
      callee: Identifier[333,339] name="quoted"
      arguments: Literal[340,341] value=1 raw="1"
  body[6]: ExpressionStatement[344,358]
    expression: CallExpression[344,357]
      callee: Identifier[344,351] name="divided"
      arguments[0]: Literal[352,353] value=4 raw="4"
      arguments[1]: Literal[355,356] value=2 raw="2"
  body[7]: ExpressionStatement[359,392]
    expression: CallExpression[359,391]
      callee: MemberExpression[359,370]
        object: Identifier[359,366] name="console"
        property: Identifier[367,370] name="log"
      arguments: CallExpression[371,390]
        callee: MemberExpression[371,385]
          object: Identifier[371,375] name="JSON"
          property: Identifier[376,385] name="stringify"
        arguments: Identifier[386,389] name="log"
```

## prints {"mode":"minify"}: code

```
var log=[];function quoted(a){if(!a)log.push(`line\n${a}`);if(!a)log.push(`brace${"}"}`,'q"uote');if(!a)log.push(`half${a/2}`);if(!a)log.push(`outer${`inner${a}`}`,`${/}`/.test(a)}`)}function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push("divided")}quoted(0);quoted(1);divided(4,2);console.log(JSON.stringify(log));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function quoted(a){if(!a)log.push(`line\n${a}`);if(!a)log.push("brace}",'q"uote');if(!a)log.push(`half${a/2}`);if(!a)log.push(`outerinner${a}`,`${/}`/.test(a)}`)}function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push("divided")}quoted(0),quoted(1),divided(4,2),console.log(JSON.stringify(log));
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function quoted(a){if(!a)log.push(`line\n${a}`);if(!a)log.push(`brace}`,`q"uote`);if(!a)log.push(`half${a/2}`);if(!a)log.push(`outerinner${a}`,`${/}`/.test(a)}`)}function tag(){return 1}function divided(a,b){if(tag`${a++/b}`||tag`/}`)log.push(`divided`)}quoted(0),quoted(1),divided(4,2),console.log(JSON.stringify(log));
```
