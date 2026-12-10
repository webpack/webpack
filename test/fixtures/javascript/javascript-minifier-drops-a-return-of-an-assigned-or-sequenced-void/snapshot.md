## tokenizes: tokens

```
var[0,3] name[4,9] ;[9,10] function[11,19] name[20,28] ([28,29] name[29,30] )[30,31] {[32,33] return[35,41] ([42,43] name[43,48] =[49,50] void[51,55] name[56,63] .[63,64] name[64,67] ([67,68] string[68,78|69,77]="assigned" ,[78,79] name[80,81] )[81,82] )[82,83] ;[83,84] }[85,86] function[87,95] name[96,105] ([105,106] name[106,107] )[107,108] {[109,110] return[112,118] ([119,120] name[120,125] =[126,127] name[128,129] )[129,130] ,[130,131] ([132,133] name[133,140] .[140,141] name[141,144] ([144,145] string[145,156|146,155]="sequenced" ,[156,157] name[158,159] )[159,160] ,[160,161] void[162,166] name[167,172] ++/--[172,174] )[174,175] ;[175,176] }[177,178] function[179,187] name[188,194] ([194,195] name[195,196] )[196,197] {[198,199] return[201,207] ([208,209] name[209,214] =[215,216] ([217,218] name[218,225] .[225,226] name[226,229] ([229,230] string[230,238|231,237]="nested" ,[238,239] name[240,241] )[241,242] ,[242,243] void[244,248] num[249,250] )[250,251] )[251,252] ;[252,253] }[254,255] comment[256,325|258,325|256,258]// function[326,334] name[335,343] ([343,344] name[344,345] )[345,346] {[347,348] return[350,356] ([357,358] name[358,363] _=[364,366] void[367,371] name[372,373] )[373,374] ;[374,375] }[376,377] name[378,385] .[385,386] name[386,389] ([389,390] name[390,398] ([398,399] num[399,400] )[400,401] ,[401,402] name[403,408] )[408,409] ;[409,410] name[411,418] .[418,419] name[419,422] ([422,423] name[423,432] ([432,433] num[433,434] )[434,435] ,[435,436] name[437,442] )[442,443] ;[443,444] name[445,452] .[452,453] name[453,456] ([456,457] name[457,463] ([463,464] num[464,465] )[465,466] ,[466,467] name[468,473] )[473,474] ;[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,496] ([496,497] num[497,498] )[498,499] ,[499,500] name[501,506] )[506,507] ;[507,508] end=509
```

## parses: tree

```
Program[0,509] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,9] name="state"
  body[1]: FunctionDeclaration[11,86]
    id: Identifier[20,28] name="assigned"
    params: Identifier[29,30] name="x"
    body: BlockStatement[32,86]
      body: ReturnStatement[35,84]
        argument: AssignmentExpression[43,82] operator="="
          left: Identifier[43,48] name="state"
          right: UnaryExpression[51,82] prefix operator="void"
            argument: CallExpression[56,82]
              callee: MemberExpression[56,67]
                object: Identifier[56,63] name="console"
                property: Identifier[64,67] name="log"
              arguments[0]: Literal[68,78] value="assigned" raw="\"assigned\""
              arguments[1]: Identifier[80,81] name="x"
  body[2]: FunctionDeclaration[87,178]
    id: Identifier[96,105] name="sequenced"
    params: Identifier[106,107] name="x"
    body: BlockStatement[109,178]
      body: ReturnStatement[112,176]
        argument: SequenceExpression[119,175]
          expressions[0]: AssignmentExpression[120,129] operator="="
            left: Identifier[120,125] name="state"
            right: Identifier[128,129] name="x"
          expressions[1]: SequenceExpression[133,174]
            expressions[0]: CallExpression[133,160]
              callee: MemberExpression[133,144]
                object: Identifier[133,140] name="console"
                property: Identifier[141,144] name="log"
              arguments[0]: Literal[145,156] value="sequenced" raw="\"sequenced\""
              arguments[1]: Identifier[158,159] name="x"
            expressions[1]: UnaryExpression[162,174] prefix operator="void"
              argument: UpdateExpression[167,174] operator="++"
                argument: Identifier[167,172] name="state"
  body[3]: FunctionDeclaration[179,255]
    id: Identifier[188,194] name="nested"
    params: Identifier[195,196] name="x"
    body: BlockStatement[198,255]
      body: ReturnStatement[201,253]
        argument: AssignmentExpression[209,251] operator="="
          left: Identifier[209,214] name="state"
          right: SequenceExpression[218,250]
            expressions[0]: CallExpression[218,242]
              callee: MemberExpression[218,229]
                object: Identifier[218,225] name="console"
                property: Identifier[226,229] name="log"
              arguments[0]: Literal[230,238] value="nested" raw="\"nested\""
              arguments[1]: Identifier[240,241] name="x"
            expressions[1]: UnaryExpression[244,250] prefix operator="void"
              argument: Literal[249,250] value=0 raw="0"
  body[4]: FunctionDeclaration[326,377]
    id: Identifier[335,343] name="compound"
    params: Identifier[344,345] name="x"
    body: BlockStatement[347,377]
      body: ReturnStatement[350,375]
        argument: AssignmentExpression[358,373] operator="+="
          left: Identifier[358,363] name="state"
          right: UnaryExpression[367,373] prefix operator="void"
            argument: Identifier[372,373] name="x"
  body[5]: ExpressionStatement[378,410]
    expression: CallExpression[378,409]
      callee: MemberExpression[378,389]
        object: Identifier[378,385] name="console"
        property: Identifier[386,389] name="log"
      arguments[0]: CallExpression[390,401]
        callee: Identifier[390,398] name="assigned"
        arguments: Literal[399,400] value=1 raw="1"
      arguments[1]: Identifier[403,408] name="state"
  body[6]: ExpressionStatement[411,444]
    expression: CallExpression[411,443]
      callee: MemberExpression[411,422]
        object: Identifier[411,418] name="console"
        property: Identifier[419,422] name="log"
      arguments[0]: CallExpression[423,435]
        callee: Identifier[423,432] name="sequenced"
        arguments: Literal[433,434] value=2 raw="2"
      arguments[1]: Identifier[437,442] name="state"
  body[7]: ExpressionStatement[445,475]
    expression: CallExpression[445,474]
      callee: MemberExpression[445,456]
        object: Identifier[445,452] name="console"
        property: Identifier[453,456] name="log"
      arguments[0]: CallExpression[457,466]
        callee: Identifier[457,463] name="nested"
        arguments: Literal[464,465] value=3 raw="3"
      arguments[1]: Identifier[468,473] name="state"
  body[8]: ExpressionStatement[476,508]
    expression: CallExpression[476,507]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments[0]: CallExpression[488,499]
        callee: Identifier[488,496] name="compound"
        arguments: Literal[497,498] value=4 raw="4"
      arguments[1]: Identifier[501,506] name="state"
```

## prints {"mode":"minify"}: code

```
var state;function assigned(x){return state=void console.log("assigned",x)}function sequenced(x){return state=x,console.log("sequenced",x),void state++}function nested(x){return state=(console.log("nested",x),void 0)}function compound(x){return state+=void x}console.log(assigned(1),state);console.log(sequenced(2),state);console.log(nested(3),state);console.log(compound(4),state);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var state;function assigned(x){state=void console.log("assigned",x)}function sequenced(x){state=x,console.log("sequenced",x),state++}function nested(x){state=(console.log("nested",x),void 0)}function compound(x){return state+=void x}console.log(assigned(1),state),console.log(sequenced(2),state),console.log(nested(3),state),console.log(compound(4),state);
```
