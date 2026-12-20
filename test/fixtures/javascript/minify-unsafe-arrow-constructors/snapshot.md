## tokenizes: tokens

```
name[0,10] .[10,11] name[11,22] =[23,24] new[25,28] ([29,30] ([30,31] function[31,39] ([40,41] )[41,42] {[43,44] }[44,45] )[45,46] )[46,47] ([47,48] )[48,49] ;[49,50] name[51,61] .[61,62] name[62,71] =[72,73] function[74,82] ([83,84] name[84,89] ,[89,90] name[91,96] )[96,97] {[98,99] return[101,107] name[108,113] ;[113,114] }[115,116] ;[116,117] name[118,125] .[125,126] name[126,129] ([129,130] typeof[130,136] name[137,147] .[147,148] name[148,159] ,[159,160] name[161,171] .[171,172] name[172,181] ([181,182] num[182,183] ,[183,184] num[185,186] )[186,187] )[187,188] ;[188,189] name[191,201] .[201,202] name[202,220] =[221,222] function[223,231] ([232,233] name[233,237] )[237,238] {[239,240] name[242,249] .[249,250] name[250,253] ([253,254] typeof[254,260] new[261,264] ([265,266] name[266,270] ?[271,272] function[273,281] ([282,283] )[283,284] {[285,286] }[286,287] :[288,289] function[290,298] ([299,300] )[300,301] {[302,303] }[303,304] )[304,305] ([305,306] )[306,307] )[307,308] ;[308,309] name[311,318] .[318,319] name[319,322] ([322,323] typeof[323,329] new[330,333] ([334,335] name[335,342] .[342,343] name[343,346] ([346,347] string[347,355|348,354]="before" )[355,356] ,[356,357] function[358,366] ([367,368] )[368,369] {[370,371] }[371,372] )[372,373] ([373,374] )[374,375] )[375,376] ;[376,377] name[379,386] .[386,387] name[387,390] ([390,391] typeof[391,397] new[398,401] ([402,403] name[403,407] ||[408,410] function[411,419] ([420,421] )[421,422] {[423,424] }[424,425] )[425,426] ([426,427] )[427,428] )[428,429] ;[429,430] name[432,439] .[439,440] name[440,443] ([443,444] typeof[444,450] new[451,454] ([455,456] !/~[456,457] name[457,461] &&[462,464] function[465,473] ([474,475] )[475,476] {[477,478] }[478,479] )[479,480] ([480,481] )[481,482] )[482,483] ;[483,484] name[486,493] .[493,494] name[494,497] ([497,498] typeof[498,504] new[505,508] ([509,510] name[510,520] .[520,521] name[521,529] =[530,531] function[532,540] ([541,542] )[542,543] {[544,545] }[545,546] )[546,547] ([547,548] )[548,549] )[549,550] ;[550,551] }[552,553] ;[553,554] name[555,565] .[565,566] name[566,584] ([584,585] false[585,590] )[590,591] ;[591,592] end=593
```

## parses: tree

```
Program[0,593] sourceType="script"
  body[0]: ExpressionStatement[0,50]
    expression: AssignmentExpression[0,49] operator="="
      left: MemberExpression[0,22]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,22] name="constructed"
      right: NewExpression[25,49]
        callee: FunctionExpression[31,45]
          body: BlockStatement[43,45]
  body[1]: ExpressionStatement[51,117]
    expression: AssignmentExpression[51,116] operator="="
      left: MemberExpression[51,71]
        object: Identifier[51,61] name="globalThis"
        property: Identifier[62,71] name="duplicate"
      right: FunctionExpression[74,116]
        params[0]: Identifier[84,89] name="value"
        params[1]: Identifier[91,96] name="value"
        body: BlockStatement[98,116]
          body: ReturnStatement[101,114]
            argument: Identifier[108,113] name="value"
  body[2]: ExpressionStatement[118,189]
    expression: CallExpression[118,188]
      callee: MemberExpression[118,129]
        object: Identifier[118,125] name="console"
        property: Identifier[126,129] name="log"
      arguments[0]: UnaryExpression[130,159] prefix operator="typeof"
        argument: MemberExpression[137,159]
          object: Identifier[137,147] name="globalThis"
          property: Identifier[148,159] name="constructed"
      arguments[1]: CallExpression[161,187]
        callee: MemberExpression[161,181]
          object: Identifier[161,171] name="globalThis"
          property: Identifier[172,181] name="duplicate"
        arguments[0]: Literal[182,183] value=1 raw="1"
        arguments[1]: Literal[185,186] value=2 raw="2"
  body[3]: ExpressionStatement[191,554]
    expression: AssignmentExpression[191,553] operator="="
      left: MemberExpression[191,220]
        object: Identifier[191,201] name="globalThis"
        property: Identifier[202,220] name="selectConstructors"
      right: FunctionExpression[223,553]
        params: Identifier[233,237] name="flag"
        body: BlockStatement[239,553]
          body[0]: ExpressionStatement[242,309]
            expression: CallExpression[242,308]
              callee: MemberExpression[242,253]
                object: Identifier[242,249] name="console"
                property: Identifier[250,253] name="log"
              arguments: UnaryExpression[254,307] prefix operator="typeof"
                argument: NewExpression[261,307]
                  callee: ConditionalExpression[266,304]
                    test: Identifier[266,270] name="flag"
                    consequent: FunctionExpression[273,287]
                      body: BlockStatement[285,287]
                    alternate: FunctionExpression[290,304]
                      body: BlockStatement[302,304]
          body[1]: ExpressionStatement[311,377]
            expression: CallExpression[311,376]
              callee: MemberExpression[311,322]
                object: Identifier[311,318] name="console"
                property: Identifier[319,322] name="log"
              arguments: UnaryExpression[323,375] prefix operator="typeof"
                argument: NewExpression[330,375]
                  callee: SequenceExpression[335,372]
                    expressions[0]: CallExpression[335,356]
                      callee: MemberExpression[335,346]
                        object: Identifier[335,342] name="console"
                        property: Identifier[343,346] name="log"
                      arguments: Literal[347,355] value="before" raw="\"before\""
                    expressions[1]: FunctionExpression[358,372]
                      body: BlockStatement[370,372]
          body[2]: ExpressionStatement[379,430]
            expression: CallExpression[379,429]
              callee: MemberExpression[379,390]
                object: Identifier[379,386] name="console"
                property: Identifier[387,390] name="log"
              arguments: UnaryExpression[391,428] prefix operator="typeof"
                argument: NewExpression[398,428]
                  callee: LogicalExpression[403,425] operator="||"
                    left: Identifier[403,407] name="flag"
                    right: FunctionExpression[411,425]
                      body: BlockStatement[423,425]
          body[3]: ExpressionStatement[432,484]
            expression: CallExpression[432,483]
              callee: MemberExpression[432,443]
                object: Identifier[432,439] name="console"
                property: Identifier[440,443] name="log"
              arguments: UnaryExpression[444,482] prefix operator="typeof"
                argument: NewExpression[451,482]
                  callee: LogicalExpression[456,479] operator="&&"
                    left: UnaryExpression[456,461] prefix operator="!"
                      argument: Identifier[457,461] name="flag"
                    right: FunctionExpression[465,479]
                      body: BlockStatement[477,479]
          body[4]: ExpressionStatement[486,551]
            expression: CallExpression[486,550]
              callee: MemberExpression[486,497]
                object: Identifier[486,493] name="console"
                property: Identifier[494,497] name="log"
              arguments: UnaryExpression[498,549] prefix operator="typeof"
                argument: NewExpression[505,549]
                  callee: AssignmentExpression[510,546] operator="="
                    left: MemberExpression[510,529]
                      object: Identifier[510,520] name="globalThis"
                      property: Identifier[521,529] name="selected"
                    right: FunctionExpression[532,546]
                      body: BlockStatement[544,546]
  body[4]: ExpressionStatement[555,592]
    expression: CallExpression[555,591]
      callee: MemberExpression[555,584]
        object: Identifier[555,565] name="globalThis"
        property: Identifier[566,584] name="selectConstructors"
      arguments: Literal[585,590] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
throws: Argument name clash (2:40)
```

## prints {"mode":"minify","module":false,"compress":{"unsafe_arrows":true,"ecma":2015,"keep_fargs":true},"mangle":false}: code

```
globalThis.constructed=new function(){},globalThis.duplicate=function(value,value){return value},console.log(typeof globalThis.constructed,globalThis.duplicate(1,2)),globalThis.selectConstructors=flag=>{console.log(typeof new(flag?function(){}:function(){})),console.log(typeof new(console.log("before"),function(){})),console.log(typeof new(flag||function(){})),console.log(typeof new(!flag&&function(){})),console.log(typeof new(globalThis.selected=function(){}))},globalThis.selectConstructors(!1);
```
