## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] &&[42,44] name[45,49] ([49,50] )[50,51] ;[51,52] }[53,54] typeof[55,61] name[62,67] ==/!=/===/!==[68,70] string[71,81|72,80]="function" &&[82,84] name[85,90] ([90,91] )[91,92] ;[92,93] function[94,102] name[103,108] ([108,109] )[109,110] {[111,112] typeof[114,120] name[121,125] ==/!=/===/!==[126,128] string[129,139|130,138]="function" &&[140,142] name[143,147] ([147,148] )[148,149] ;[149,150] }[151,152] name[153,160] .[160,161] name[161,164] ([164,165] name[165,170] )[170,171] ;[171,172] function[174,182] name[183,190] ([190,191] )[191,192] {[193,194] function[196,204] name[205,213] ([213,214] )[214,215] {[216,217] }[217,218] name[220,228] =[229,230] num[231,232] ;[232,233] return[235,241] typeof[242,248] name[249,257] ;[257,258] }[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,280] ([280,281] )[281,282] )[282,283] ;[283,284] function[286,294] name[295,302] ([302,303] name[303,308] )[308,309] {[310,311] function[313,321] name[322,327] ([327,328] )[328,329] {[330,331] }[331,332] return[334,340] typeof[341,347] name[348,353] ;[353,354] }[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,376] ([376,377] num[377,378] )[378,379] )[379,380] ;[380,381] function[383,391] name[392,399] ([399,400] )[400,401] {[402,403] name[405,410] :[410,411] function[412,420] name[421,426] ([426,427] )[427,428] {[429,430] }[430,431] return[433,439] typeof[440,446] name[447,452] ;[452,453] }[454,455] name[456,463] .[463,464] name[464,467] ([467,468] name[468,475] ([475,476] )[476,477] )[477,478] ;[478,479] function[481,489] name[490,497] ([497,498] )[498,499] {[500,501] return[503,509] typeof[510,516] name[517,522] ==/!=/===/!==[523,526] string[527,537|528,536]="function" ?[538,539] string[540,545|541,544]="yes" :[546,547] string[548,552|549,551]="no" ;[552,553] function[555,563] name[564,569] ([569,570] )[570,571] {[572,573] }[573,574] }[575,576] name[577,584] .[584,585] name[585,588] ([588,589] name[589,596] ([596,597] )[597,598] )[598,599] ;[599,600] end=601
```

## parses: tree

```
Program[0,601] sourceType="script"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="count"
      init: Literal[12,13] value=2 raw="2"
  body[1]: FunctionDeclaration[15,54]
    id: Identifier[24,28] name="down"
    body: BlockStatement[31,54]
      body: ExpressionStatement[34,52]
        expression: LogicalExpression[34,51] operator="&&"
          left: UpdateExpression[34,41] operator="--"
            argument: Identifier[34,39] name="count"
          right: CallExpression[45,51]
            callee: Identifier[45,49] name="down"
  body[2]: ExpressionStatement[55,93]
    expression: LogicalExpression[55,92] operator="&&"
      left: BinaryExpression[55,81] operator="=="
        left: UnaryExpression[55,67] prefix operator="typeof"
          argument: Identifier[62,67] name="start"
        right: Literal[71,81] value="function" raw="\"function\""
      right: CallExpression[85,92]
        callee: Identifier[85,90] name="start"
  body[3]: FunctionDeclaration[94,152]
    id: Identifier[103,108] name="start"
    body: BlockStatement[111,152]
      body: ExpressionStatement[114,150]
        expression: LogicalExpression[114,149] operator="&&"
          left: BinaryExpression[114,139] operator="=="
            left: UnaryExpression[114,125] prefix operator="typeof"
              argument: Identifier[121,125] name="down"
            right: Literal[129,139] value="function" raw="\"function\""
          right: CallExpression[143,149]
            callee: Identifier[143,147] name="down"
  body[4]: ExpressionStatement[153,172]
    expression: CallExpression[153,171]
      callee: MemberExpression[153,164]
        object: Identifier[153,160] name="console"
        property: Identifier[161,164] name="log"
      arguments: Identifier[165,170] name="count"
  body[5]: FunctionDeclaration[174,260]
    id: Identifier[183,190] name="written"
    body: BlockStatement[193,260]
      body[0]: FunctionDeclaration[196,218]
        id: Identifier[205,213] name="replaced"
        body: BlockStatement[216,218]
      body[1]: ExpressionStatement[220,233]
        expression: AssignmentExpression[220,232] operator="="
          left: Identifier[220,228] name="replaced"
          right: Literal[231,232] value=1 raw="1"
      body[2]: ReturnStatement[235,258]
        argument: UnaryExpression[242,257] prefix operator="typeof"
          argument: Identifier[249,257] name="replaced"
  body[6]: ExpressionStatement[261,284]
    expression: CallExpression[261,283]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments: CallExpression[273,282]
        callee: Identifier[273,280] name="written"
  body[7]: FunctionDeclaration[286,356]
    id: Identifier[295,302] name="shadows"
    params: Identifier[303,308] name="value"
    body: BlockStatement[310,356]
      body[0]: FunctionDeclaration[313,332]
        id: Identifier[322,327] name="value"
        body: BlockStatement[330,332]
      body[1]: ReturnStatement[334,354]
        argument: UnaryExpression[341,353] prefix operator="typeof"
          argument: Identifier[348,353] name="value"
  body[8]: ExpressionStatement[357,381]
    expression: CallExpression[357,380]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments: CallExpression[369,379]
        callee: Identifier[369,376] name="shadows"
        arguments: Literal[377,378] value=1 raw="1"
  body[9]: FunctionDeclaration[383,455]
    id: Identifier[392,399] name="labeled"
    body: BlockStatement[402,455]
      body[0]: LabeledStatement[405,431]
        label: Identifier[405,410] name="label"
        body: FunctionDeclaration[412,431]
          id: Identifier[421,426] name="named"
          body: BlockStatement[429,431]
      body[1]: ReturnStatement[433,453]
        argument: UnaryExpression[440,452] prefix operator="typeof"
          argument: Identifier[447,452] name="named"
  body[10]: ExpressionStatement[456,479]
    expression: CallExpression[456,478]
      callee: MemberExpression[456,467]
        object: Identifier[456,463] name="console"
        property: Identifier[464,467] name="log"
      arguments: CallExpression[468,477]
        callee: Identifier[468,475] name="labeled"
  body[11]: FunctionDeclaration[481,576]
    id: Identifier[490,497] name="hoisted"
    body: BlockStatement[500,576]
      body[0]: ReturnStatement[503,553]
        argument: ConditionalExpression[510,552]
          test: BinaryExpression[510,537] operator="==="
            left: UnaryExpression[510,522] prefix operator="typeof"
              argument: Identifier[517,522] name="later"
            right: Literal[527,537] value="function" raw="\"function\""
          consequent: Literal[540,545] value="yes" raw="\"yes\""
          alternate: Literal[548,552] value="no" raw="\"no\""
      body[1]: FunctionDeclaration[555,574]
        id: Identifier[564,569] name="later"
        body: BlockStatement[572,574]
  body[12]: ExpressionStatement[577,600]
    expression: CallExpression[577,599]
      callee: MemberExpression[577,588]
        object: Identifier[577,584] name="console"
        property: Identifier[585,588] name="log"
      arguments: CallExpression[589,598]
        callee: Identifier[589,596] name="hoisted"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (25:8)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var count=2;function down(){count--&&down()}function start(){down()}start(),console.log(count),console.log("number"),console.log("function"),console.log(function(){label:function named(){}return typeof named}()),console.log("yes");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var count=2;function down(){count--&&down()}function start(){"function"==typeof down&&down()}function written(){return"number"}function shadows(value){return"function"}function labeled(){label:function named(){}return typeof named}function hoisted(){return"yes"}"function"==typeof start&&start(),console.log(count),console.log(written()),console.log(shadows(1)),console.log(labeled()),console.log(hoisted());
```
