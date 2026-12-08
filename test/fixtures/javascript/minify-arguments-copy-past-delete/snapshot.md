## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] delete[21,27] name[28,37] [[37,38] num[38,39] ][39,40] ;[40,41] for[43,46] ([47,48] var[51,54] name[55,59] =[60,61] name[62,71] .[71,72] name[72,78] ,[78,79] name[80,84] =[85,86] new[87,90] name[91,96] ([96,97] name[97,101] )[101,102] ,[102,103] name[104,108] =[109,110] num[111,112] ;[112,113] name[116,120] </>/<=/>=[121,122] name[123,127] ;[127,128] name[131,135] ++/--[135,137] )[139,140] name[143,147] [[147,148] name[148,152] ][152,153] =[154,155] name[156,165] [[165,166] name[166,170] ][170,171] ;[171,172] return[174,180] name[181,185] ;[185,186] }[187,188] function[189,197] name[198,202] ([202,203] )[203,204] {[205,206] delete[208,214] name[215,224] [[224,225] num[225,226] ][226,227] ;[227,228] var[230,233] name[234,240] =[241,242] [[243,244] ][244,245] ;[245,246] for[248,251] ([252,253] var[253,256] name[257,262] =[263,264] num[265,266] ;[266,267] name[268,273] </>/<=/>=[274,275] name[276,285] .[285,286] name[286,292] ;[292,293] name[294,299] ++/--[299,301] )[301,302] name[305,311] [[311,312] name[312,317] +/-[318,319] num[320,321] ][321,322] =[323,324] name[325,334] [[334,335] name[335,340] ][340,341] ;[341,342] return[344,350] name[351,357] ;[357,358] }[359,360] var[361,364] name[365,368] =[369,370] name[371,377] ([377,378] num[378,379] ,[379,380] num[381,382] )[382,383] ;[383,384] var[385,388] name[389,394] =[395,396] name[397,401] ([401,402] num[402,403] ,[403,404] num[405,406] ,[406,407] num[408,409] )[409,410] ;[410,411] name[412,419] .[419,420] name[420,423] ([423,424] num[424,425] in[426,428] name[429,432] ,[432,433] name[434,437] .[437,438] name[438,444] ,[444,445] num[446,447] in[448,450] name[451,456] ,[456,457] name[458,463] .[463,464] name[464,470] )[470,471] ;[471,472] end=473
```

## parses: tree

```
Program[0,473] sourceType="module"
  body[0]: FunctionDeclaration[0,188]
    id: Identifier[9,15] name="copied"
    body: BlockStatement[18,188]
      body[0]: ExpressionStatement[21,41]
        expression: UnaryExpression[21,40] prefix operator="delete"
          argument: MemberExpression[28,40] computed
            object: Identifier[28,37] name="arguments"
            property: Literal[38,39] value=0 raw="0"
      body[1]: ForStatement[43,172]
        init: VariableDeclaration[51,112] kind="var"
          declarations[0]: VariableDeclarator[55,78]
            id: Identifier[55,59] name="_len"
            init: MemberExpression[62,78]
              object: Identifier[62,71] name="arguments"
              property: Identifier[72,78] name="length"
          declarations[1]: VariableDeclarator[80,102]
            id: Identifier[80,84] name="args"
            init: NewExpression[87,102]
              callee: Identifier[91,96] name="Array"
              arguments: Identifier[97,101] name="_len"
          declarations[2]: VariableDeclarator[104,112]
            id: Identifier[104,108] name="_key"
            init: Literal[111,112] value=0 raw="0"
        test: BinaryExpression[116,127] operator="<"
          left: Identifier[116,120] name="_key"
          right: Identifier[123,127] name="_len"
        update: UpdateExpression[131,137] operator="++"
          argument: Identifier[131,135] name="_key"
        body: ExpressionStatement[143,172]
          expression: AssignmentExpression[143,171] operator="="
            left: MemberExpression[143,153] computed
              object: Identifier[143,147] name="args"
              property: Identifier[148,152] name="_key"
            right: MemberExpression[156,171] computed
              object: Identifier[156,165] name="arguments"
              property: Identifier[166,170] name="_key"
      body[2]: ReturnStatement[174,186]
        argument: Identifier[181,185] name="args"
  body[1]: FunctionDeclaration[189,360]
    id: Identifier[198,202] name="rest"
    body: BlockStatement[205,360]
      body[0]: ExpressionStatement[208,228]
        expression: UnaryExpression[208,227] prefix operator="delete"
          argument: MemberExpression[215,227] computed
            object: Identifier[215,224] name="arguments"
            property: Literal[225,226] value=1 raw="1"
      body[1]: VariableDeclaration[230,246] kind="var"
        declarations: VariableDeclarator[234,245]
          id: Identifier[234,240] name="result"
          init: ArrayExpression[243,245]
      body[2]: ForStatement[248,342]
        init: VariableDeclaration[253,266] kind="var"
          declarations: VariableDeclarator[257,266]
            id: Identifier[257,262] name="index"
            init: Literal[265,266] value=1 raw="1"
        test: BinaryExpression[268,292] operator="<"
          left: Identifier[268,273] name="index"
          right: MemberExpression[276,292]
            object: Identifier[276,285] name="arguments"
            property: Identifier[286,292] name="length"
        update: UpdateExpression[294,301] operator="++"
          argument: Identifier[294,299] name="index"
        body: ExpressionStatement[305,342]
          expression: AssignmentExpression[305,341] operator="="
            left: MemberExpression[305,322] computed
              object: Identifier[305,311] name="result"
              property: BinaryExpression[312,321] operator="-"
                left: Identifier[312,317] name="index"
                right: Literal[320,321] value=1 raw="1"
            right: MemberExpression[325,341] computed
              object: Identifier[325,334] name="arguments"
              property: Identifier[335,340] name="index"
      body[3]: ReturnStatement[344,358]
        argument: Identifier[351,357] name="result"
  body[2]: VariableDeclaration[361,384] kind="var"
    declarations: VariableDeclarator[365,383]
      id: Identifier[365,368] name="all"
      init: CallExpression[371,383]
        callee: Identifier[371,377] name="copied"
        arguments[0]: Literal[378,379] value=1 raw="1"
        arguments[1]: Literal[381,382] value=2 raw="2"
  body[3]: VariableDeclaration[385,411] kind="var"
    declarations: VariableDeclarator[389,410]
      id: Identifier[389,394] name="later"
      init: CallExpression[397,410]
        callee: Identifier[397,401] name="rest"
        arguments[0]: Literal[402,403] value=1 raw="1"
        arguments[1]: Literal[405,406] value=2 raw="2"
        arguments[2]: Literal[408,409] value=3 raw="3"
  body[4]: ExpressionStatement[412,472]
    expression: CallExpression[412,471]
      callee: MemberExpression[412,423]
        object: Identifier[412,419] name="console"
        property: Identifier[420,423] name="log"
      arguments[0]: BinaryExpression[424,432] operator="in"
        left: Literal[424,425] value=0 raw="0"
        right: Identifier[429,432] name="all"
      arguments[1]: MemberExpression[434,444]
        object: Identifier[434,437] name="all"
        property: Identifier[438,444] name="length"
      arguments[2]: BinaryExpression[446,456] operator="in"
        left: Literal[446,447] value=0 raw="0"
        right: Identifier[451,456] name="later"
      arguments[3]: MemberExpression[458,470]
        object: Identifier[458,463] name="later"
        property: Identifier[464,470] name="length"
```

## prints {"mode":"minify"}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=new Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}var all=copied(1,2);var later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}var all=copied(1,2),later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function copied(){delete arguments[0];for(var _len=arguments.length,args=Array(_len),_key=0;_key<_len;_key++)args[_key]=arguments[_key];return args}function rest(){delete arguments[1];var result=[];for(var index=1;index<arguments.length;index++)result[index-1]=arguments[index];return result}var all=copied(1,2),later=rest(1,2,3);console.log(0 in all,all.length,0 in later,later.length);
```
