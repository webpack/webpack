## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,18] ,[18,19] name[20,25] )[25,26] {[27,28] name[29,36] .[36,37] name[37,40] ([40,41] name[41,46] .[46,47] name[47,50] [[50,51] num[51,52] ][52,53] ,[53,54] name[55,60] )[60,61] ;[61,62] }[63,64] name[65,68] `[68,69] template[69,69] ${[69,71] num[71,72] **[73,75] num[76,78] }[78,79] template[79,79] `[79,80] ;[80,81] name[82,89] .[89,90] name[90,93] ([93,94] `[94,95] template[95,102] ${[102,104] num[104,105] **[106,108] num[109,111] }[111,112] template[112,112] `[112,113] ,[113,114] `[115,116] template[116,116] ${[116,118] num[118,119] **[120,122] num[123,125] }[125,126] template[126,126] `[126,127] ,[127,128] `[129,130] template[130,130] ${[130,132] num[132,133] **[134,136] num[137,139] }[139,140] template[140,140] `[140,141] ,[141,142] `[143,144] template[144,144] ${[144,146] num[146,147] **[148,150] num[151,153] }[153,154] template[154,154] `[154,155] )[155,156] ;[156,157] name[158,165] .[165,166] name[166,169] ([169,170] `[170,171] template[171,171] ${[171,173] name[173,182] }[182,183] template[183,183] `[183,184] ,[184,185] `[186,187] template[187,187] ${[187,189] name[189,197] }[197,198] template[198,198] `[198,199] ,[199,200] `[201,202] template[202,202] ${[202,204] name[204,207] }[207,208] template[208,208] `[208,209] )[209,210] ;[210,211] name[212,219] .[219,220] name[220,223] ([223,224] `[224,225] template[225,225] ${[225,227] {[227,228] name[229,237] ([237,238] )[238,239] {[240,241] name[242,249] .[249,250] name[250,253] ([253,254] string[254,263|255,262]="convert" )[263,264] ;[264,265] return[266,272] string[273,281|274,280]="object" ;[281,282] }[283,284] }[285,286] }[286,287] template[287,287] `[287,288] )[288,289] ;[289,290] name[291,298] .[298,299] name[299,302] ([302,303] `[303,304] template[304,304] ${[304,306] comment[306,316|308,314|306,308]/* num[317,318] **[319,321] num[322,324] }[324,325] template[325,325] `[325,326] )[326,327] ;[327,328] name[329,336] .[336,337] name[337,340] ([340,341] `[341,342] template[342,350] ${[350,352] num[352,353] /[354,355] num[356,357] }[357,358] template[358,358] `[358,359] ,[359,360] `[361,362] template[362,374]="backtick ` " ${[374,376] num[376,377] /[378,379] num[380,381] }[381,382] template[382,382] `[382,383] ,[383,384] `[385,386] template[386,395]="slash \\ " ${[395,397] num[397,398] /[399,400] num[401,402] }[402,403] template[403,403] `[403,404] )[404,405] ;[405,406] name[407,414] .[414,415] name[415,418] ([418,419] `[419,420] template[420,431]="dollar ${ " ${[431,433] num[433,434] /[435,436] num[437,438] }[438,439] template[439,439] `[439,440] ,[440,441] `[442,443] template[443,450]="☃ " ${[450,452] num[452,453] /[454,455] num[456,457] }[457,458] template[458,458] `[458,459] ,[459,460] `[461,462] template[462,468]="line\n" ${[468,470] num[470,471] /[472,473] num[474,475] }[475,476] template[476,476] `[476,477] )[477,478] ;[478,479] name[480,487] .[487,488] name[488,491] ([491,492] `[492,493] template[493,502] ${[502,504] num[504,505] /[506,507] num[508,509] }[509,510] template[510,510] `[510,511] ,[511,512] `[513,514] template[514,514] ${[514,516] +/-[516,517] num[517,518] }[518,519] template[519,519] `[519,520] )[520,521] ;[521,522] end=523
```

## parses: tree

```
Program[0,523] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,12] name="tag"
    params[0]: Identifier[13,18] name="parts"
    params[1]: Identifier[20,25] name="value"
    body: BlockStatement[27,64]
      body: ExpressionStatement[29,62]
        expression: CallExpression[29,61]
          callee: MemberExpression[29,40]
            object: Identifier[29,36] name="console"
            property: Identifier[37,40] name="log"
          arguments[0]: MemberExpression[41,53] computed
            object: MemberExpression[41,50]
              object: Identifier[41,46] name="parts"
              property: Identifier[47,50] name="raw"
            property: Literal[51,52] value=0 raw="0"
          arguments[1]: Identifier[55,60] name="value"
  body[1]: ExpressionStatement[65,81]
    expression: TaggedTemplateExpression[65,80]
      tag: Identifier[65,68] name="tag"
      quasi: TemplateLiteral[68,80]
        quasis[0]: TemplateElement[69,69] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[79,79] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[71,78] operator="**"
          left: Literal[71,72] value=4 raw="4"
          right: Literal[76,78] value=14 raw="14"
  body[2]: ExpressionStatement[82,157]
    expression: CallExpression[82,156]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments[0]: TemplateLiteral[94,113]
        quasis[0]: TemplateElement[95,102] value={"raw":"prefix ","cooked":"prefix "}
        quasis[1]: TemplateElement[112,112] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[104,111] operator="**"
          left: Literal[104,105] value=4 raw="4"
          right: Literal[109,111] value=14 raw="14"
      arguments[1]: TemplateLiteral[115,127]
        quasis[0]: TemplateElement[116,116] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[126,126] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[118,125] operator="**"
          left: Literal[118,119] value=4 raw="4"
          right: Literal[123,125] value=11 raw="11"
      arguments[2]: TemplateLiteral[129,141]
        quasis[0]: TemplateElement[130,130] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[140,140] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[132,139] operator="**"
          left: Literal[132,133] value=4 raw="4"
          right: Literal[137,139] value=12 raw="12"
      arguments[3]: TemplateLiteral[143,155]
        quasis[0]: TemplateElement[144,144] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[154,154] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[146,153] operator="**"
          left: Literal[146,147] value=4 raw="4"
          right: Literal[151,153] value=14 raw="14"
  body[3]: ExpressionStatement[158,211]
    expression: CallExpression[158,210]
      callee: MemberExpression[158,169]
        object: Identifier[158,165] name="console"
        property: Identifier[166,169] name="log"
      arguments[0]: TemplateLiteral[170,184]
        quasis[0]: TemplateElement[171,171] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[183,183] value={"raw":"","cooked":""} tail
        expressions: Identifier[173,182] name="undefined"
      arguments[1]: TemplateLiteral[186,199]
        quasis[0]: TemplateElement[187,187] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[198,198] value={"raw":"","cooked":""} tail
        expressions: Identifier[189,197] name="Infinity"
      arguments[2]: TemplateLiteral[201,209]
        quasis[0]: TemplateElement[202,202] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[208,208] value={"raw":"","cooked":""} tail
        expressions: Identifier[204,207] name="NaN"
  body[4]: ExpressionStatement[212,290]
    expression: CallExpression[212,289]
      callee: MemberExpression[212,223]
        object: Identifier[212,219] name="console"
        property: Identifier[220,223] name="log"
      arguments: TemplateLiteral[224,288]
        quasis[0]: TemplateElement[225,225] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[287,287] value={"raw":"","cooked":""} tail
        expressions: ObjectExpression[227,286]
          properties: Property[229,284] method kind="init"
            key: Identifier[229,237] name="toString"
            value: FunctionExpression[237,284]
              body: BlockStatement[240,284]
                body[0]: ExpressionStatement[242,265]
                  expression: CallExpression[242,264]
                    callee: MemberExpression[242,253]
                      object: Identifier[242,249] name="console"
                      property: Identifier[250,253] name="log"
                    arguments: Literal[254,263] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[266,282]
                  argument: Literal[273,281] value="object" raw="\"object\""
  body[5]: ExpressionStatement[291,328]
    expression: CallExpression[291,327]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments: TemplateLiteral[303,326]
        quasis[0]: TemplateElement[304,304] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[325,325] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[317,324] operator="**"
          left: Literal[317,318] value=4 raw="4"
          right: Literal[322,324] value=14 raw="14"
  body[6]: ExpressionStatement[329,406]
    expression: CallExpression[329,405]
      callee: MemberExpression[329,340]
        object: Identifier[329,336] name="console"
        property: Identifier[337,340] name="log"
      arguments[0]: TemplateLiteral[341,359]
        quasis[0]: TemplateElement[342,350] value={"raw":"quote \" ","cooked":"quote \" "}
        quasis[1]: TemplateElement[358,358] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[352,357] operator="/"
          left: Literal[352,353] value=1 raw="1"
          right: Literal[356,357] value=0 raw="0"
      arguments[1]: TemplateLiteral[361,383]
        quasis[0]: TemplateElement[362,374] value={"raw":"backtick \\` ","cooked":"backtick ` "}
        quasis[1]: TemplateElement[382,382] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[376,381] operator="/"
          left: Literal[376,377] value=1 raw="1"
          right: Literal[380,381] value=0 raw="0"
      arguments[2]: TemplateLiteral[385,404]
        quasis[0]: TemplateElement[386,395] value={"raw":"slash \\\\ ","cooked":"slash \\ "}
        quasis[1]: TemplateElement[403,403] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[397,402] operator="/"
          left: Literal[397,398] value=1 raw="1"
          right: Literal[401,402] value=0 raw="0"
  body[7]: ExpressionStatement[407,479]
    expression: CallExpression[407,478]
      callee: MemberExpression[407,418]
        object: Identifier[407,414] name="console"
        property: Identifier[415,418] name="log"
      arguments[0]: TemplateLiteral[419,440]
        quasis[0]: TemplateElement[420,431] value={"raw":"dollar \\${ ","cooked":"dollar ${ "}
        quasis[1]: TemplateElement[439,439] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[433,438] operator="/"
          left: Literal[433,434] value=1 raw="1"
          right: Literal[437,438] value=0 raw="0"
      arguments[1]: TemplateLiteral[442,459]
        quasis[0]: TemplateElement[443,450] value={"raw":"\\u2603 ","cooked":"☃ "}
        quasis[1]: TemplateElement[458,458] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[452,457] operator="/"
          left: Literal[452,453] value=1 raw="1"
          right: Literal[456,457] value=0 raw="0"
      arguments[2]: TemplateLiteral[461,477]
        quasis[0]: TemplateElement[462,468] value={"raw":"line\\n","cooked":"line\n"}
        quasis[1]: TemplateElement[476,476] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[470,475] operator="/"
          left: Literal[470,471] value=1 raw="1"
          right: Literal[474,475] value=0 raw="0"
  body[8]: ExpressionStatement[480,522]
    expression: CallExpression[480,521]
      callee: MemberExpression[480,491]
        object: Identifier[480,487] name="console"
        property: Identifier[488,491] name="log"
      arguments[0]: TemplateLiteral[492,511]
        quasis[0]: TemplateElement[493,502] value={"raw":"</script>","cooked":"</script>"}
        quasis[1]: TemplateElement[510,510] value={"raw":"","cooked":""} tail
        expressions: BinaryExpression[504,509] operator="/"
          left: Literal[504,505] value=1 raw="1"
          right: Literal[508,509] value=0 raw="0"
      arguments[1]: TemplateLiteral[513,520]
        quasis[0]: TemplateElement[514,514] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[519,519] value={"raw":"","cooked":""} tail
        expressions: UnaryExpression[516,518] prefix operator="-"
          argument: Literal[517,518] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function tag(parts, value) {
  console.log(parts.raw[0], value);
}
tag`${4 ** 14}`;
console.log(`prefix ${4 ** 14}`, `${4 ** 11}`, `${4 ** 12}`, `${4 ** 14}`);
console.log(`${undefined}`, `${Infinity}`, `${NaN}`);
console.log(
  `${{
    toString() {
      console.log("convert");
      return "object";
    },
  }}`
);
console.log(`${4 ** 14}`);
console.log(`quote " ${1 / 0}`, `backtick \` ${1 / 0}`, `slash \\ ${1 / 0}`);
console.log(`dollar \${ ${1 / 0}`, `\u2603 ${1 / 0}`, `line\n${1 / 0}`);
console.log(`<\/script>${1 / 0}`, `${-0}`);
```

## prints {"mode":"minify"}: code

```
function tag(parts,value){console.log(parts.raw[0],value)}tag`${4**14}`;console.log(`prefix ${4**14}`,`${4**11}`,`${4**12}`,`${4**14}`);console.log(`${undefined}`,`${Infinity}`,`${NaN}`);console.log(`${{toString(){console.log("convert");return"object"}}}`);console.log(`${4**14}`);console.log(`quote " ${1/0}`,`backtick \` ${1/0}`,`slash \\ ${1/0}`);console.log(`dollar \${ ${1/0}`,`☃ ${1/0}`,`line\n${1/0}`);console.log(`<\/script>${1/0}`,`${-0}`);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function tag(parts,value){console.log(parts.raw[0],value)}tag`${4**14}`,console.log(`prefix ${4**14}`,`4194304`,`${4**12}`,`${4**14}`),console.log(`undefined`,`${1/0}`,`NaN`),console.log(`${{toString:()=>(console.log(`convert`),`object`)}}`),console.log(`${4**14}`),console.log(`quote " Infinity`,"backtick ` Infinity",`slash \\ Infinity`),console.log("dollar ${ Infinity",`☃ Infinity`,`line\nInfinity`),console.log(`<\/script>Infinity`,`0`);
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
function tag(parts,value){console.log(parts.raw[0],value)}tag`${4**14}`,console.log(`prefix ${4**14}`,`4194304`,`${4**12}`,`${4**14}`),console.log(`undefined`,`${1/0}`,`NaN`),console.log(`${{toString:()=>(console.log(`convert`),`object`)}}`),console.log(`${/* kept */4**14}`),console.log(`quote " Infinity`,"backtick ` Infinity",`slash \\ Infinity`),console.log("dollar ${ Infinity",`☃ Infinity`,`line\nInfinity`),console.log(`<\/script>Infinity`,`0`);
```

## prints {"mode":"minify","compress":false,"mangle":false,"ecma":2020}: code

```
function tag(parts,value){console.log(parts.raw[0],value)}tag`${4**14}`;console.log(`prefix ${4**14}`,`${4**11}`,`${4**12}`,`${4**14}`);console.log(`${undefined}`,`${Infinity}`,`${NaN}`);console.log(`${{toString(){console.log("convert");return"object"}}}`);console.log(`${4**14}`);console.log(`quote " ${1/0}`,`backtick \` ${1/0}`,`slash \\ ${1/0}`);console.log(`dollar \${ ${1/0}`,`☃ ${1/0}`,`line\n${1/0}`);console.log(`<\/script>${1/0}`,`${-0}`);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
function tag(o,l){console.log(o.raw[0],l)}tag`${4**14}`,console.log(`prefix ${4**14}`,`4194304`,`${4**12}`,`${4**14}`),console.log(`undefined`,`${1/0}`,`NaN`),console.log(`${{toString:()=>(console.log(`convert`),`object`)}}`),console.log(`${4**14}`),console.log(`quote " Infinity`,"backtick ` Infinity",`slash \\ Infinity`),console.log("dollar ${ Infinity",`☃ Infinity`,`line\nInfinity`),console.log(`<\/script>Infinity`,`0`);
```

## prints {"mode":"copy"}: code

```
function tag(parts, value) { console.log(parts.raw[0], value); }
tag`${4 ** 14}`;
console.log(`prefix ${4 ** 14}`, `${4 ** 11}`, `${4 ** 12}`, `${4 ** 14}`);
console.log(`${undefined}`, `${Infinity}`, `${NaN}`);
console.log(`${{ toString() { console.log("convert"); return "object"; } }}`);
console.log(`${/* kept */ 4 ** 14}`);
console.log(`quote " ${1 / 0}`, `backtick \` ${1 / 0}`, `slash \\ ${1 / 0}`);
console.log(`dollar \${ ${1 / 0}`, `\u2603 ${1 / 0}`, `line\n${1 / 0}`);
console.log(`</script>${1 / 0}`, `${-0}`);

```
