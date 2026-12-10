## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] string[12,18|13,17]="name" ;[18,19] function[20,28] name[29,35] ([35,36] )[36,37] {[38,39] const[41,46] name[47,51] =[52,53] ([54,55] )[55,56] =>[57,59] num[60,61] ;[61,62] function[64,72] name[73,78] ([78,79] )[79,80] {[81,82] function[85,93] name[94,99] ([99,100] )[100,101] {[102,103] return[107,113] name[114,118] ([118,119] )[119,120] ;[120,121] }[124,125] return[128,134] name[135,140] ([140,141] )[141,142] ;[142,143] }[145,146] return[148,154] name[155,160] ([160,161] )[161,162] ;[162,163] }[164,165] name[166,173] .[173,174] name[174,177] ([177,178] name[178,184] ([184,185] )[185,186] )[186,187] ;[187,188] function[189,197] name[198,205] ([205,206] )[206,207] {[208,209] const[211,216] name[217,221] =[222,223] ([224,225] )[225,226] =>[227,229] num[230,231] ;[231,232] function[234,242] name[243,247] ([247,248] )[248,249] {[250,251] return[254,260] name[261,265] ([265,266] )[266,267] ;[267,268] }[270,271] name[273,280] .[280,281] name[281,284] ([284,285] name[285,289] ([289,290] )[290,291] )[291,292] ;[292,293] name[295,299] =[300,301] null[302,306] ;[306,307] return[309,315] name[316,320] ;[320,321] }[322,323] name[324,331] .[331,332] name[332,335] ([335,336] name[336,343] ([343,344] )[344,345] )[345,346] ;[346,347] function[348,356] name[357,362] ([362,363] )[363,364] {[365,366] const[368,373] name[374,378] =[379,380] ([381,382] )[382,383] =>[384,386] name[387,392] ;[392,393] function[395,403] name[404,408] ([408,409] )[409,410] {[411,412] return[415,421] name[422,426] ([426,427] )[427,428] ;[428,429] }[431,432] return[434,440] name[441,445] ([445,446] )[446,447] ;[447,448] }[449,450] name[451,458] .[458,459] name[459,462] ([462,463] name[463,468] ([468,469] )[469,470] )[470,471] ;[471,472] end=473
```

## parses: tree

```
Program[0,473] sourceType="script"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: Identifier[4,9] name="yield"
      init: Literal[12,18] value="name" raw="\"name\""
  body[1]: FunctionDeclaration[20,165]
    id: Identifier[29,35] name="nested"
    body: BlockStatement[38,165]
      body[0]: VariableDeclaration[41,62] kind="const"
        declarations: VariableDeclarator[47,61]
          id: Identifier[47,51] name="read"
          init: ArrowFunctionExpression[54,61] expression
            body: Literal[60,61] value=1 raw="1"
      body[1]: FunctionDeclaration[64,146]
        id: Identifier[73,78] name="outer"
        body: BlockStatement[81,146]
          body[0]: FunctionDeclaration[85,125]
            id: Identifier[94,99] name="inner"
            body: BlockStatement[102,125]
              body: ReturnStatement[107,121]
                argument: CallExpression[114,120]
                  callee: Identifier[114,118] name="read"
          body[1]: ReturnStatement[128,143]
            argument: CallExpression[135,142]
              callee: Identifier[135,140] name="inner"
      body[2]: ReturnStatement[148,163]
        argument: CallExpression[155,162]
          callee: Identifier[155,160] name="outer"
  body[2]: ExpressionStatement[166,188]
    expression: CallExpression[166,187]
      callee: MemberExpression[166,177]
        object: Identifier[166,173] name="console"
        property: Identifier[174,177] name="log"
      arguments: CallExpression[178,186]
        callee: Identifier[178,184] name="nested"
  body[3]: FunctionDeclaration[189,323]
    id: Identifier[198,205] name="written"
    body: BlockStatement[208,323]
      body[0]: VariableDeclaration[211,232] kind="const"
        declarations: VariableDeclarator[217,231]
          id: Identifier[217,221] name="read"
          init: ArrowFunctionExpression[224,231] expression
            body: Literal[230,231] value=2 raw="2"
      body[1]: FunctionDeclaration[234,271]
        id: Identifier[243,247] name="call"
        body: BlockStatement[250,271]
          body: ReturnStatement[254,268]
            argument: CallExpression[261,267]
              callee: Identifier[261,265] name="read"
      body[2]: ExpressionStatement[273,293]
        expression: CallExpression[273,292]
          callee: MemberExpression[273,284]
            object: Identifier[273,280] name="console"
            property: Identifier[281,284] name="log"
          arguments: CallExpression[285,291]
            callee: Identifier[285,289] name="call"
      body[3]: ExpressionStatement[295,307]
        expression: AssignmentExpression[295,306] operator="="
          left: Identifier[295,299] name="call"
          right: Literal[302,306] raw="null"
      body[4]: ReturnStatement[309,321]
        argument: Identifier[316,320] name="call"
  body[4]: ExpressionStatement[324,347]
    expression: CallExpression[324,346]
      callee: MemberExpression[324,335]
        object: Identifier[324,331] name="console"
        property: Identifier[332,335] name="log"
      arguments: CallExpression[336,345]
        callee: Identifier[336,343] name="written"
  body[5]: FunctionDeclaration[348,450]
    id: Identifier[357,362] name="named"
    body: BlockStatement[365,450]
      body[0]: VariableDeclaration[368,393] kind="const"
        declarations: VariableDeclarator[374,392]
          id: Identifier[374,378] name="read"
          init: ArrowFunctionExpression[381,392] expression
            body: Identifier[387,392] name="yield"
      body[1]: FunctionDeclaration[395,432]
        id: Identifier[404,408] name="call"
        body: BlockStatement[411,432]
          body: ReturnStatement[415,429]
            argument: CallExpression[422,428]
              callee: Identifier[422,426] name="read"
      body[2]: ReturnStatement[434,448]
        argument: CallExpression[441,447]
          callee: Identifier[441,445] name="call"
  body[6]: ExpressionStatement[451,472]
    expression: CallExpression[451,471]
      callee: MemberExpression[451,462]
        object: Identifier[451,458] name="console"
        property: Identifier[459,462] name="log"
      arguments: CallExpression[463,470]
        callee: Identifier[463,468] name="named"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:4)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log(1),console.log(function(){let read=()=>2;function call(){return read()}return console.log(call()),call=null}()),console.log(function(){let read=()=>"name";return read()}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var yield="name";function nested(){return 1}console.log(nested());function written(){let read=()=>2;function call(){return read()}return console.log(call()),call=null}console.log(written());function named(){let read=()=>yield;return read()}console.log(named());
```
