## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] )[20,21] {[22,23] if[25,27] ([28,29] name[29,33] )[33,34] function[35,43] name[44,50] ([50,51] )[51,52] {[53,54] }[54,55] name[57,64] .[64,65] name[65,68] ([68,69] string[69,77|70,76]="unread" ,[77,78] name[79,83] )[83,84] ;[84,85] }[86,87] name[88,94] ([94,95] num[95,96] )[96,97] ;[97,98] name[99,105] ([105,106] num[106,107] )[107,108] ;[108,109] function[111,119] name[120,125] ([125,126] name[126,130] )[130,131] {[132,133] if[135,137] ([138,139] name[139,143] )[143,144] function[145,153] name[154,160] ([160,161] )[161,162] {[163,164] }[164,165] else[167,171] name[172,179] .[179,180] name[180,183] ([183,184] string[184,190|185,189]="else" )[190,191] ;[191,192] }[193,194] name[195,200] ([200,201] num[201,202] )[202,203] ;[203,204] name[205,210] ([210,211] num[211,212] )[212,213] ;[213,214] function[216,224] name[225,229] ([229,230] name[230,234] )[234,235] {[236,237] if[239,241] ([242,243] name[243,247] )[247,248] function[251,259] name[260,266] ([266,267] )[267,268] {[269,270] return[274,280] num[281,282] ;[282,283] }[286,287] return[289,295] typeof[296,302] name[303,309] ;[309,310] }[311,312] name[313,320] .[320,321] name[321,324] ([324,325] name[325,329] ([329,330] num[330,331] )[331,332] ,[332,333] name[334,338] ([338,339] num[339,340] )[340,341] )[341,342] ;[342,343] function[345,353] name[354,363] ([363,364] name[364,368] )[368,369] {[370,371] if[373,375] ([376,377] name[377,381] )[381,382] function[383,391] name[392,398] ([398,399] )[399,400] {[401,402] }[402,403] return[405,411] name[412,416] ([416,417] string[417,432|418,431]="typeof helper" )[432,433] ;[433,434] }[435,436] name[437,444] .[444,445] name[445,448] ([448,449] name[449,458] ([458,459] num[459,460] )[460,461] ,[461,462] name[463,472] ([472,473] num[473,474] )[474,475] )[475,476] ;[476,477] end=478
```

## parses: tree

```
Program[0,478] sourceType="script"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,15] name="unread"
    params: Identifier[16,20] name="flag"
    body: BlockStatement[22,87]
      body[0]: IfStatement[25,55]
        test: Identifier[29,33] name="flag"
        consequent: FunctionDeclaration[35,55]
          id: Identifier[44,50] name="helper"
          body: BlockStatement[53,55]
      body[1]: ExpressionStatement[57,85]
        expression: CallExpression[57,84]
          callee: MemberExpression[57,68]
            object: Identifier[57,64] name="console"
            property: Identifier[65,68] name="log"
          arguments[0]: Literal[69,77] value="unread" raw="\"unread\""
          arguments[1]: Identifier[79,83] name="flag"
  body[1]: ExpressionStatement[88,98]
    expression: CallExpression[88,97]
      callee: Identifier[88,94] name="unread"
      arguments: Literal[95,96] value=0 raw="0"
  body[2]: ExpressionStatement[99,109]
    expression: CallExpression[99,108]
      callee: Identifier[99,105] name="unread"
      arguments: Literal[106,107] value=1 raw="1"
  body[3]: FunctionDeclaration[111,194]
    id: Identifier[120,125] name="other"
    params: Identifier[126,130] name="flag"
    body: BlockStatement[132,194]
      body: IfStatement[135,192]
        test: Identifier[139,143] name="flag"
        consequent: FunctionDeclaration[145,165]
          id: Identifier[154,160] name="helper"
          body: BlockStatement[163,165]
        alternate: ExpressionStatement[172,192]
          expression: CallExpression[172,191]
            callee: MemberExpression[172,183]
              object: Identifier[172,179] name="console"
              property: Identifier[180,183] name="log"
            arguments: Literal[184,190] value="else" raw="\"else\""
  body[4]: ExpressionStatement[195,204]
    expression: CallExpression[195,203]
      callee: Identifier[195,200] name="other"
      arguments: Literal[201,202] value=0 raw="0"
  body[5]: ExpressionStatement[205,214]
    expression: CallExpression[205,213]
      callee: Identifier[205,210] name="other"
      arguments: Literal[211,212] value=1 raw="1"
  body[6]: FunctionDeclaration[216,312]
    id: Identifier[225,229] name="read"
    params: Identifier[230,234] name="flag"
    body: BlockStatement[236,312]
      body[0]: IfStatement[239,287]
        test: Identifier[243,247] name="flag"
        consequent: FunctionDeclaration[251,287]
          id: Identifier[260,266] name="helper"
          body: BlockStatement[269,287]
            body: ReturnStatement[274,283]
              argument: Literal[281,282] value=1 raw="1"
      body[1]: ReturnStatement[289,310]
        argument: UnaryExpression[296,309] prefix operator="typeof"
          argument: Identifier[303,309] name="helper"
  body[7]: ExpressionStatement[313,343]
    expression: CallExpression[313,342]
      callee: MemberExpression[313,324]
        object: Identifier[313,320] name="console"
        property: Identifier[321,324] name="log"
      arguments[0]: CallExpression[325,332]
        callee: Identifier[325,329] name="read"
        arguments: Literal[330,331] value=0 raw="0"
      arguments[1]: CallExpression[334,341]
        callee: Identifier[334,338] name="read"
        arguments: Literal[339,340] value=1 raw="1"
  body[8]: FunctionDeclaration[345,436]
    id: Identifier[354,363] name="evaluated"
    params: Identifier[364,368] name="flag"
    body: BlockStatement[370,436]
      body[0]: IfStatement[373,403]
        test: Identifier[377,381] name="flag"
        consequent: FunctionDeclaration[383,403]
          id: Identifier[392,398] name="helper"
          body: BlockStatement[401,403]
      body[1]: ReturnStatement[405,434]
        argument: CallExpression[412,433]
          callee: Identifier[412,416] name="eval"
          arguments: Literal[417,432] value="typeof helper" raw="\"typeof helper\""
  body[9]: ExpressionStatement[437,477]
    expression: CallExpression[437,476]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments[0]: CallExpression[449,461]
        callee: Identifier[449,458] name="evaluated"
        arguments: Literal[459,460] value=0 raw="0"
      arguments[1]: CallExpression[463,475]
        callee: Identifier[463,472] name="evaluated"
        arguments: Literal[473,474] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:11)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function unread(flag){console.log("unread",flag)}unread(0),unread(1);function other(flag){if(!flag)console.log("else")}other(0),other(1);function read(flag){if(flag)function helper(){return 1}return typeof helper}console.log(read(0),read(1));function evaluated(flag){if(flag)function helper(){}return eval("typeof helper")}console.log(evaluated(0),evaluated(1));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function unread(flag){console.log("unread",flag)}unread(0),unread(1);function other(flag){if(!flag)console.log("else")}other(0),other(1);function read(flag){if(flag)function helper(){return 1}return typeof helper}console.log(read(0),read(1));function evaluated(flag){if(flag)function helper(){}return eval("typeof helper")}console.log(evaluated(0),evaluated(1));
```
