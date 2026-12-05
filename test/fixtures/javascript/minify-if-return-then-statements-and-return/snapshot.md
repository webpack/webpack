## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] name[28,36] )[36,37] {[38,39] var[41,44] name[45,48] =[49,50] false[51,56] ,[56,57] name[60,64] ;[64,65] return[67,73] function[74,82] ([83,84] )[84,85] {[86,87] if[90,92] ([93,94] name[94,97] )[97,98] return[99,105] name[106,110] ;[110,111] name[114,117] =[118,119] true[120,124] ;[124,125] name[128,132] =[133,134] name[135,143] ([143,144] )[144,145] ;[145,146] name[149,157] =[158,159] null[160,164] ;[164,165] return[168,174] name[175,179] ;[179,180] }[182,183] ;[183,184] }[185,186] function[187,195] name[196,203] ([203,204] name[204,209] )[209,210] {[211,212] if[214,216] ([217,218] !/~[218,219] name[219,224] )[224,225] {[226,227] return[230,236] string[237,243|238,242]="none" ;[243,244] }[246,247] name[249,252] .[252,253] name[253,257] ([257,258] name[258,263] )[263,264] ;[264,265] return[267,273] name[274,279] ;[279,280] }[281,282] var[283,286] name[287,293] =[294,295] name[296,300] ([300,301] function[301,309] ([310,311] )[311,312] {[313,314] name[316,319] .[319,320] name[320,324] ([324,325] string[325,330|326,329]="ran" )[330,331] ;[331,332] return[334,340] num[341,343] ;[343,344] }[345,346] )[346,347] ;[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,367] ([367,368] )[368,369] ,[369,370] name[371,377] ([377,378] )[378,379] ,[379,380] name[381,388] ([388,389] num[389,390] )[390,391] ,[391,392] name[393,400] ([400,401] num[401,402] )[402,403] ,[403,404] name[405,408] .[408,409] name[409,413] ([413,414] )[414,415] )[415,416] ;[416,417] end=418
```

## parses: tree

```
Program[0,418] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,186]
    id: Identifier[23,27] name="once"
    params: Identifier[28,36] name="callback"
    body: BlockStatement[38,186]
      body[0]: VariableDeclaration[41,65] kind="var"
        declarations[0]: VariableDeclarator[45,56]
          id: Identifier[45,48] name="ran"
          init: Literal[51,56] value=false raw="false"
        declarations[1]: VariableDeclarator[60,64]
          id: Identifier[60,64] name="memo"
      body[1]: ReturnStatement[67,184]
        argument: FunctionExpression[74,183]
          body: BlockStatement[86,183]
            body[0]: IfStatement[90,111]
              test: Identifier[94,97] name="ran"
              consequent: ReturnStatement[99,111]
                argument: Identifier[106,110] name="memo"
            body[1]: ExpressionStatement[114,125]
              expression: AssignmentExpression[114,124] operator="="
                left: Identifier[114,117] name="ran"
                right: Literal[120,124] value=true raw="true"
            body[2]: ExpressionStatement[128,146]
              expression: AssignmentExpression[128,145] operator="="
                left: Identifier[128,132] name="memo"
                right: CallExpression[135,145]
                  callee: Identifier[135,143] name="callback"
            body[3]: ExpressionStatement[149,165]
              expression: AssignmentExpression[149,164] operator="="
                left: Identifier[149,157] name="callback"
                right: Literal[160,164] raw="null"
            body[4]: ReturnStatement[168,180]
              argument: Identifier[175,179] name="memo"
  body[2]: FunctionDeclaration[187,282]
    id: Identifier[196,203] name="guarded"
    params: Identifier[204,209] name="value"
    body: BlockStatement[211,282]
      body[0]: IfStatement[214,247]
        test: UnaryExpression[218,224] prefix operator="!"
          argument: Identifier[219,224] name="value"
        consequent: BlockStatement[226,247]
          body: ReturnStatement[230,244]
            argument: Literal[237,243] value="none" raw="\"none\""
      body[1]: ExpressionStatement[249,265]
        expression: CallExpression[249,264]
          callee: MemberExpression[249,257]
            object: Identifier[249,252] name="log"
            property: Identifier[253,257] name="push"
          arguments: Identifier[258,263] name="value"
      body[2]: ReturnStatement[267,280]
        argument: Identifier[274,279] name="value"
  body[3]: VariableDeclaration[283,348] kind="var"
    declarations: VariableDeclarator[287,347]
      id: Identifier[287,293] name="answer"
      init: CallExpression[296,347]
        callee: Identifier[296,300] name="once"
        arguments: FunctionExpression[301,346]
          body: BlockStatement[313,346]
            body[0]: ExpressionStatement[316,332]
              expression: CallExpression[316,331]
                callee: MemberExpression[316,324]
                  object: Identifier[316,319] name="log"
                  property: Identifier[320,324] name="push"
                arguments: Literal[325,330] value="ran" raw="\"ran\""
            body[1]: ReturnStatement[334,344]
              argument: Literal[341,343] value=42 raw="42"
  body[4]: ExpressionStatement[349,417]
    expression: CallExpression[349,416]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments[0]: CallExpression[361,369]
        callee: Identifier[361,367] name="answer"
      arguments[1]: CallExpression[371,379]
        callee: Identifier[371,377] name="answer"
      arguments[2]: CallExpression[381,391]
        callee: Identifier[381,388] name="guarded"
        arguments: Literal[389,390] value=0 raw="0"
      arguments[3]: CallExpression[393,403]
        callee: Identifier[393,400] name="guarded"
        arguments: Literal[401,402] value=1 raw="1"
      arguments[4]: CallExpression[405,415]
        callee: MemberExpression[405,413]
          object: Identifier[405,408] name="log"
          property: Identifier[409,413] name="join"
```

## prints {"mode":"minify"}: code

```
var log=[];function once(callback){var ran=false,memo;return function(){if(ran)return memo;ran=true;memo=callback();callback=null;return memo}}function guarded(value){if(!value){return"none"}log.push(value);return value}var answer=once(function(){log.push("ran");return 42});console.log(answer(),answer(),guarded(0),guarded(1),log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function once(callback){var ran=!1,memo;return function(){return ran?memo:(ran=!0,memo=callback(),callback=null,memo)}}function guarded(value){return value?(log.push(value),value):"none"}var answer=once(function(){return log.push("ran"),42});console.log(answer(),answer(),guarded(0),guarded(1),log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function once(callback){var ran=!1,memo;return function(){return ran?memo:(ran=!0,memo=callback(),callback=null,memo)}}function guarded(value){return value?(log.push(value),value):`none`}var answer=once(function(){return log.push(`ran`),42});console.log(answer(),answer(),guarded(0),guarded(1),log.join());
```
