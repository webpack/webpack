## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,33] )[33,34] {[35,36] name[38,41] .[41,42] name[42,46] ([46,47] name[47,53] ([53,54] name[54,59] )[59,60] )[60,61] ;[61,62] }[63,64] function[65,73] name[74,81] ([81,82] name[82,83] )[83,84] {[85,86] if[88,90] ([91,92] ([92,93] name[93,97] ([97,98] regexp[98,107|99,106]=/\),!x\)/ )[107,108] ,[108,109] !/~[110,111] name[111,112] )[112,113] )[113,114] name[115,119] ([119,120] string[120,129|121,128]="bracket" )[129,130] ;[130,131] }[132,133] function[134,142] name[143,150] ([150,151] name[151,152] )[152,153] {[154,155] if[157,159] ([160,161] ([161,162] name[162,166] ([166,167] regexp[167,170|168,169]=/x/ )[170,171] ,[171,172] !/~[173,174] name[174,175] )[175,176] )[176,177] name[178,182] ([182,183] string[183,192|184,191]="control" )[192,193] ;[193,194] }[195,196] function[197,205] name[206,211] ([211,212] name[212,213] )[213,214] {[215,216] if[218,220] ([221,222] name[222,223] )[223,224] return[225,231] ;[231,232] name[234,238] ([238,239] regexp[239,243|240,242]=/\(/ )[243,244] ;[244,245] name[247,251] ([251,252] string[252,259|253,258]="guard" )[259,260] ;[260,261] }[262,263] name[264,271] ([271,272] false[272,277] )[277,278] ;[278,279] name[280,287] ([287,288] true[288,292] )[292,293] ;[293,294] name[295,302] ([302,303] false[303,308] )[308,309] ;[309,310] name[311,318] ([318,319] true[319,323] )[323,324] ;[324,325] name[326,331] ([331,332] num[332,333] )[333,334] ;[334,335] name[336,341] ([341,342] num[342,343] )[343,344] ;[344,345] name[346,353] .[353,354] name[354,357] ([357,358] name[358,361] .[361,362] name[362,366] ([366,367] )[367,368] )[368,369] ;[369,370] end=371
```

## parses: tree

```
Program[0,371] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,64]
    id: Identifier[23,27] name="note"
    params: Identifier[28,33] name="value"
    body: BlockStatement[35,64]
      body: ExpressionStatement[38,62]
        expression: CallExpression[38,61]
          callee: MemberExpression[38,46]
            object: Identifier[38,41] name="log"
            property: Identifier[42,46] name="push"
          arguments: CallExpression[47,60]
            callee: Identifier[47,53] name="String"
            arguments: Identifier[54,59] name="value"
  body[2]: FunctionDeclaration[65,133]
    id: Identifier[74,81] name="bracket"
    params: Identifier[82,83] name="b"
    body: BlockStatement[85,133]
      body: IfStatement[88,131]
        test: SequenceExpression[93,112]
          expressions[0]: CallExpression[93,108]
            callee: Identifier[93,97] name="note"
            arguments: Literal[98,107] raw="/\\),!x\\)/"
          expressions[1]: UnaryExpression[110,112] prefix operator="!"
            argument: Identifier[111,112] name="b"
        consequent: ExpressionStatement[115,131]
          expression: CallExpression[115,130]
            callee: Identifier[115,119] name="note"
            arguments: Literal[120,129] value="bracket" raw="\"bracket\""
  body[3]: FunctionDeclaration[134,196]
    id: Identifier[143,150] name="control"
    params: Identifier[151,152] name="b"
    body: BlockStatement[154,196]
      body: IfStatement[157,194]
        test: SequenceExpression[162,175]
          expressions[0]: CallExpression[162,171]
            callee: Identifier[162,166] name="note"
            arguments: Literal[167,170] raw="/x/"
          expressions[1]: UnaryExpression[173,175] prefix operator="!"
            argument: Identifier[174,175] name="b"
        consequent: ExpressionStatement[178,194]
          expression: CallExpression[178,193]
            callee: Identifier[178,182] name="note"
            arguments: Literal[183,192] value="control" raw="\"control\""
  body[4]: FunctionDeclaration[197,263]
    id: Identifier[206,211] name="guard"
    params: Identifier[212,213] name="t"
    body: BlockStatement[215,263]
      body[0]: IfStatement[218,232]
        test: Identifier[222,223] name="t"
        consequent: ReturnStatement[225,232]
      body[1]: ExpressionStatement[234,245]
        expression: CallExpression[234,244]
          callee: Identifier[234,238] name="note"
          arguments: Literal[239,243] raw="/\\(/"
      body[2]: ExpressionStatement[247,261]
        expression: CallExpression[247,260]
          callee: Identifier[247,251] name="note"
          arguments: Literal[252,259] value="guard" raw="\"guard\""
  body[5]: ExpressionStatement[264,279]
    expression: CallExpression[264,278]
      callee: Identifier[264,271] name="bracket"
      arguments: Literal[272,277] value=false raw="false"
  body[6]: ExpressionStatement[280,294]
    expression: CallExpression[280,293]
      callee: Identifier[280,287] name="bracket"
      arguments: Literal[288,292] value=true raw="true"
  body[7]: ExpressionStatement[295,310]
    expression: CallExpression[295,309]
      callee: Identifier[295,302] name="control"
      arguments: Literal[303,308] value=false raw="false"
  body[8]: ExpressionStatement[311,325]
    expression: CallExpression[311,324]
      callee: Identifier[311,318] name="control"
      arguments: Literal[319,323] value=true raw="true"
  body[9]: ExpressionStatement[326,335]
    expression: CallExpression[326,334]
      callee: Identifier[326,331] name="guard"
      arguments: Literal[332,333] value=0 raw="0"
  body[10]: ExpressionStatement[336,345]
    expression: CallExpression[336,344]
      callee: Identifier[336,341] name="guard"
      arguments: Literal[342,343] value=1 raw="1"
  body[11]: ExpressionStatement[346,370]
    expression: CallExpression[346,369]
      callee: MemberExpression[346,357]
        object: Identifier[346,353] name="console"
        property: Identifier[354,357] name="log"
      arguments: CallExpression[358,368]
        callee: MemberExpression[358,366]
          object: Identifier[358,361] name="log"
          property: Identifier[362,366] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){if(note(/\),!x\)/),!b)note("bracket")}function control(b){if(note(/x/),!b)note("control")}function guard(t){if(t)return;note(/\(/);note("guard")}bracket(false);bracket(true);control(false);control(true);guard(0);guard(1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){note(/\),!x\)/),b||note("bracket")}function control(b){note(/x/),b||note("control")}function guard(t){t||(note(/\(/),note("guard"))}bracket(!1),bracket(!0),control(!1),control(!0),guard(0),guard(1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function note(value){log.push(String(value))}function bracket(b){note(/\),!x\)/),b||note(`bracket`)}function control(b){note(/x/),b||note(`control`)}function guard(t){t||(note(/\(/),note(`guard`))}bracket(!1),bracket(!0),control(!1),control(!0),guard(0),guard(1),console.log(log.join());
```
