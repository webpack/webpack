## tokenizes: tokens

```
comment[0,98|2,98|0,2]// function[99,107] name[108,113] ([113,114] )[114,115] {[116,117] var[119,122] name[123,132] =[133,134] num[135,136] ;[136,137] ([139,140] function[140,148] ([149,150] )[150,151] {[152,153] name[156,163] .[163,164] name[164,167] ([167,168] name[168,177] .[177,178] name[178,184] )[184,185] ;[185,186] }[188,189] )[189,190] ([190,191] num[191,192] ,[192,193] num[194,195] )[195,196] ;[196,197] }[198,199] name[200,205] ([205,206] )[206,207] ;[207,208] name[209,214] ([214,215] )[215,216] ;[216,217] function[218,226] name[227,233] ([233,234] name[234,237] )[237,238] {[239,240] var[242,245] name[246,255] =[256,257] name[258,261] ([261,262] string[262,270|263,269]="effect" )[270,271] ;[271,272] name[274,277] ([277,278] string[278,285|279,284]="after" )[285,286] ;[286,287] }[288,289] name[290,296] ([296,297] name[297,304] .[304,305] name[305,308] )[308,309] ;[309,310] name[311,317] ([317,318] name[318,325] .[325,326] name[326,329] )[329,330] ;[330,331] function[332,340] name[341,345] ([345,346] )[346,347] {[348,349] var[351,354] name[355,364] =[365,366] num[367,368] ;[368,369] return[371,377] name[378,387] ;[387,388] }[389,390] name[391,398] .[398,399] name[399,402] ([402,403] name[403,407] ([407,408] )[408,409] ,[409,410] name[411,415] ([415,416] num[416,417] )[417,418] )[418,419] ;[419,420] function[421,429] name[430,436] ([436,437] )[437,438] {[439,440] var[442,445] name[446,455] =[456,457] num[458,459] ;[459,460] return[462,468] function[469,477] ([478,479] )[479,480] {[481,482] return[485,491] name[492,501] ;[501,502] }[504,505] ;[505,506] }[507,508] name[509,516] .[516,517] name[517,520] ([520,521] name[521,527] ([527,528] )[528,529] ([529,530] num[530,531] )[531,532] .[532,533] name[533,539] ,[539,540] name[541,547] ([547,548] )[548,549] ([549,550] num[550,551] ,[551,552] num[553,554] )[554,555] .[555,556] name[556,562] )[562,563] ;[563,564] end=565
```

## parses: tree

```
Program[0,565] sourceType="script"
  body[0]: FunctionDeclaration[99,199]
    id: Identifier[108,113] name="outer"
    body: BlockStatement[116,199]
      body[0]: VariableDeclaration[119,137] kind="var"
        declarations: VariableDeclarator[123,136]
          id: Identifier[123,132] name="arguments"
          init: Literal[135,136] value=5 raw="5"
      body[1]: ExpressionStatement[139,197]
        expression: CallExpression[139,196]
          callee: FunctionExpression[140,189]
            body: BlockStatement[152,189]
              body: ExpressionStatement[156,186]
                expression: CallExpression[156,185]
                  callee: MemberExpression[156,167]
                    object: Identifier[156,163] name="console"
                    property: Identifier[164,167] name="log"
                  arguments: MemberExpression[168,184]
                    object: Identifier[168,177] name="arguments"
                    property: Identifier[178,184] name="length"
          arguments[0]: Literal[191,192] value=7 raw="7"
          arguments[1]: Literal[194,195] value=1 raw="1"
  body[1]: ExpressionStatement[200,208]
    expression: CallExpression[200,207]
      callee: Identifier[200,205] name="outer"
  body[2]: ExpressionStatement[209,217]
    expression: CallExpression[209,216]
      callee: Identifier[209,214] name="outer"
  body[3]: FunctionDeclaration[218,289]
    id: Identifier[227,233] name="effect"
    params: Identifier[234,237] name="log"
    body: BlockStatement[239,289]
      body[0]: VariableDeclaration[242,272] kind="var"
        declarations: VariableDeclarator[246,271]
          id: Identifier[246,255] name="arguments"
          init: CallExpression[258,271]
            callee: Identifier[258,261] name="log"
            arguments: Literal[262,270] value="effect" raw="\"effect\""
      body[1]: ExpressionStatement[274,287]
        expression: CallExpression[274,286]
          callee: Identifier[274,277] name="log"
          arguments: Literal[278,285] value="after" raw="\"after\""
  body[4]: ExpressionStatement[290,310]
    expression: CallExpression[290,309]
      callee: Identifier[290,296] name="effect"
      arguments: MemberExpression[297,308]
        object: Identifier[297,304] name="console"
        property: Identifier[305,308] name="log"
  body[5]: ExpressionStatement[311,331]
    expression: CallExpression[311,330]
      callee: Identifier[311,317] name="effect"
      arguments: MemberExpression[318,329]
        object: Identifier[318,325] name="console"
        property: Identifier[326,329] name="log"
  body[6]: FunctionDeclaration[332,390]
    id: Identifier[341,345] name="read"
    body: BlockStatement[348,390]
      body[0]: VariableDeclaration[351,369] kind="var"
        declarations: VariableDeclarator[355,368]
          id: Identifier[355,364] name="arguments"
          init: Literal[367,368] value=6 raw="6"
      body[1]: ReturnStatement[371,388]
        argument: Identifier[378,387] name="arguments"
  body[7]: ExpressionStatement[391,420]
    expression: CallExpression[391,419]
      callee: MemberExpression[391,402]
        object: Identifier[391,398] name="console"
        property: Identifier[399,402] name="log"
      arguments[0]: CallExpression[403,409]
        callee: Identifier[403,407] name="read"
      arguments[1]: CallExpression[411,418]
        callee: Identifier[411,415] name="read"
        arguments: Literal[416,417] value=1 raw="1"
  body[8]: FunctionDeclaration[421,508]
    id: Identifier[430,436] name="nested"
    body: BlockStatement[439,508]
      body[0]: VariableDeclaration[442,460] kind="var"
        declarations: VariableDeclarator[446,459]
          id: Identifier[446,455] name="arguments"
          init: Literal[458,459] value=7 raw="7"
      body[1]: ReturnStatement[462,506]
        argument: FunctionExpression[469,505]
          body: BlockStatement[481,505]
            body: ReturnStatement[485,502]
              argument: Identifier[492,501] name="arguments"
  body[9]: ExpressionStatement[509,564]
    expression: CallExpression[509,563]
      callee: MemberExpression[509,520]
        object: Identifier[509,516] name="console"
        property: Identifier[517,520] name="log"
      arguments[0]: MemberExpression[521,539]
        object: CallExpression[521,532]
          callee: CallExpression[521,529]
            callee: Identifier[521,527] name="nested"
          arguments: Literal[530,531] value=1 raw="1"
        property: Identifier[533,539] name="length"
      arguments[1]: MemberExpression[541,562]
        object: CallExpression[541,555]
          callee: CallExpression[541,549]
            callee: Identifier[541,547] name="nested"
          arguments[0]: Literal[550,551] value=1 raw="1"
          arguments[1]: Literal[553,554] value=2 raw="2"
        property: Identifier[556,562] name="length"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (3:5)
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function outer(){(function(){console.log(arguments.length)})(7,1)}outer();outer();function effect(log){log("effect"),log("after")}effect(console.log),effect(console.log);function read(){var arguments=6;return arguments}console.log(read(),read(1));function nested(){return function(){return arguments}}console.log(nested()(1).length,nested()(1,2).length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function outer(){(function(){console.log(arguments.length)})(7,1)}outer();outer();function effect(log){log("effect"),log("after")}effect(console.log),effect(console.log);function read(){var arguments=6;return arguments}console.log(read(),read(1));function nested(){return function(){return arguments}}console.log(nested()(1).length,nested()(1,2).length);
```
