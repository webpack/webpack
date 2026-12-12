## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,30] ([30,31] name[31,35] )[35,36] {[37,38] if[40,42] ([43,44] !/~[44,45] name[45,49] )[49,50] {[51,52] for[55,58] ([59,60] var[60,63] name[64,65] =[66,67] num[68,69] ;[69,70] name[71,72] </>/<=/>=[73,74] num[75,76] ;[76,77] name[78,79] ++/--[79,81] )[81,82] name[83,86] .[86,87] name[87,91] ([91,92] string[92,95|93,94]="a" +/-[96,97] name[98,99] )[99,100] ;[100,101] for[104,107] ([108,109] var[109,112] name[113,114] =[115,116] num[117,118] ;[118,119] name[120,121] </>/<=/>=[122,123] num[124,125] ;[125,126] name[127,128] ++/--[128,130] )[130,131] name[132,135] .[135,136] name[136,140] ([140,141] string[141,144|142,143]="b" +/-[145,146] name[147,148] )[148,149] ;[149,150] }[152,153] else[154,158] for[159,162] ([163,164] var[164,167] name[168,169] =[170,171] num[172,173] ;[173,174] name[175,176] </>/<=/>=[177,178] num[179,180] ;[180,181] name[182,183] ++/--[183,185] )[185,186] name[187,190] .[190,191] name[191,195] ([195,196] string[196,199|197,198]="c" +/-[200,201] name[202,203] )[203,204] ;[204,205] }[206,207] function[208,216] name[217,221] ([221,222] name[222,226] ,[226,227] name[228,233] )[233,234] {[235,236] if[238,240] ([241,242] !/~[242,243] name[243,247] )[247,248] {[249,250] for[253,256] ([257,258] var[258,261] name[262,263] =[264,265] num[266,267] ;[267,268] name[269,270] </>/<=/>=[271,272] num[273,274] ;[274,275] name[276,277] ++/--[277,279] )[279,280] name[281,284] .[284,285] name[285,289] ([289,290] string[290,293|291,292]="d" +/-[294,295] name[296,297] )[297,298] ;[298,299] for[302,305] ([306,307] var[307,310] name[311,312] =[313,314] num[315,316] ;[316,317] name[318,319] </>/<=/>=[320,321] num[322,323] ;[323,324] name[325,326] ++/--[326,328] )[328,329] name[330,333] .[333,334] name[334,338] ([338,339] string[339,342|340,341]="e" +/-[343,344] name[345,346] )[346,347] ;[347,348] }[350,351] else[352,356] for[357,360] ([361,362] var[362,365] name[366,367] =[368,369] num[370,371] ;[371,372] name[373,374] </>/<=/>=[375,376] num[377,378] ;[378,379] name[380,381] ++/--[381,383] )[383,384] if[385,387] ([388,389] name[389,394] )[394,395] name[396,399] .[399,400] name[400,404] ([404,405] string[405,408|406,407]="f" +/-[409,410] name[411,412] )[412,413] ;[413,414] }[415,416] name[417,424] ([424,425] false[425,430] )[430,431] ;[431,432] name[433,440] ([440,441] true[441,445] )[445,446] ;[446,447] name[448,452] ([452,453] false[453,458] ,[458,459] false[460,465] )[465,466] ;[466,467] name[468,472] ([472,473] true[473,477] ,[477,478] true[479,483] )[483,484] ;[484,485] name[486,490] ([490,491] true[491,495] ,[495,496] false[497,502] )[502,503] ;[503,504] name[505,512] .[512,513] name[513,516] ([516,517] name[517,520] .[520,521] name[521,525] ([525,526] )[526,527] )[527,528] ;[528,529] end=530
```

## parses: tree

```
Program[0,530] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,207]
    id: Identifier[23,30] name="swapped"
    params: Identifier[31,35] name="flag"
    body: BlockStatement[37,207]
      body: IfStatement[40,205]
        test: UnaryExpression[44,49] prefix operator="!"
          argument: Identifier[45,49] name="flag"
        consequent: BlockStatement[51,153]
          body[0]: ForStatement[55,101]
            init: VariableDeclaration[60,69] kind="var"
              declarations: VariableDeclarator[64,69]
                id: Identifier[64,65] name="i"
                init: Literal[68,69] value=0 raw="0"
            test: BinaryExpression[71,76] operator="<"
              left: Identifier[71,72] name="i"
              right: Literal[75,76] value=2 raw="2"
            update: UpdateExpression[78,81] operator="++"
              argument: Identifier[78,79] name="i"
            body: ExpressionStatement[83,101]
              expression: CallExpression[83,100]
                callee: MemberExpression[83,91]
                  object: Identifier[83,86] name="log"
                  property: Identifier[87,91] name="push"
                arguments: BinaryExpression[92,99] operator="+"
                  left: Literal[92,95] value="a" raw="\"a\""
                  right: Identifier[98,99] name="i"
          body[1]: ForStatement[104,150]
            init: VariableDeclaration[109,118] kind="var"
              declarations: VariableDeclarator[113,118]
                id: Identifier[113,114] name="j"
                init: Literal[117,118] value=0 raw="0"
            test: BinaryExpression[120,125] operator="<"
              left: Identifier[120,121] name="j"
              right: Literal[124,125] value=2 raw="2"
            update: UpdateExpression[127,130] operator="++"
              argument: Identifier[127,128] name="j"
            body: ExpressionStatement[132,150]
              expression: CallExpression[132,149]
                callee: MemberExpression[132,140]
                  object: Identifier[132,135] name="log"
                  property: Identifier[136,140] name="push"
                arguments: BinaryExpression[141,148] operator="+"
                  left: Literal[141,144] value="b" raw="\"b\""
                  right: Identifier[147,148] name="j"
        alternate: ForStatement[159,205]
          init: VariableDeclaration[164,173] kind="var"
            declarations: VariableDeclarator[168,173]
              id: Identifier[168,169] name="k"
              init: Literal[172,173] value=0 raw="0"
          test: BinaryExpression[175,180] operator="<"
            left: Identifier[175,176] name="k"
            right: Literal[179,180] value=2 raw="2"
          update: UpdateExpression[182,185] operator="++"
            argument: Identifier[182,183] name="k"
          body: ExpressionStatement[187,205]
            expression: CallExpression[187,204]
              callee: MemberExpression[187,195]
                object: Identifier[187,190] name="log"
                property: Identifier[191,195] name="push"
              arguments: BinaryExpression[196,203] operator="+"
                left: Literal[196,199] value="c" raw="\"c\""
                right: Identifier[202,203] name="k"
  body[2]: FunctionDeclaration[208,416]
    id: Identifier[217,221] name="kept"
    params[0]: Identifier[222,226] name="flag"
    params[1]: Identifier[228,233] name="inner"
    body: BlockStatement[235,416]
      body: IfStatement[238,414]
        test: UnaryExpression[242,247] prefix operator="!"
          argument: Identifier[243,247] name="flag"
        consequent: BlockStatement[249,351]
          body[0]: ForStatement[253,299]
            init: VariableDeclaration[258,267] kind="var"
              declarations: VariableDeclarator[262,267]
                id: Identifier[262,263] name="i"
                init: Literal[266,267] value=0 raw="0"
            test: BinaryExpression[269,274] operator="<"
              left: Identifier[269,270] name="i"
              right: Literal[273,274] value=2 raw="2"
            update: UpdateExpression[276,279] operator="++"
              argument: Identifier[276,277] name="i"
            body: ExpressionStatement[281,299]
              expression: CallExpression[281,298]
                callee: MemberExpression[281,289]
                  object: Identifier[281,284] name="log"
                  property: Identifier[285,289] name="push"
                arguments: BinaryExpression[290,297] operator="+"
                  left: Literal[290,293] value="d" raw="\"d\""
                  right: Identifier[296,297] name="i"
          body[1]: ForStatement[302,348]
            init: VariableDeclaration[307,316] kind="var"
              declarations: VariableDeclarator[311,316]
                id: Identifier[311,312] name="j"
                init: Literal[315,316] value=0 raw="0"
            test: BinaryExpression[318,323] operator="<"
              left: Identifier[318,319] name="j"
              right: Literal[322,323] value=2 raw="2"
            update: UpdateExpression[325,328] operator="++"
              argument: Identifier[325,326] name="j"
            body: ExpressionStatement[330,348]
              expression: CallExpression[330,347]
                callee: MemberExpression[330,338]
                  object: Identifier[330,333] name="log"
                  property: Identifier[334,338] name="push"
                arguments: BinaryExpression[339,346] operator="+"
                  left: Literal[339,342] value="e" raw="\"e\""
                  right: Identifier[345,346] name="j"
        alternate: ForStatement[357,414]
          init: VariableDeclaration[362,371] kind="var"
            declarations: VariableDeclarator[366,371]
              id: Identifier[366,367] name="k"
              init: Literal[370,371] value=0 raw="0"
          test: BinaryExpression[373,378] operator="<"
            left: Identifier[373,374] name="k"
            right: Literal[377,378] value=2 raw="2"
          update: UpdateExpression[380,383] operator="++"
            argument: Identifier[380,381] name="k"
          body: IfStatement[385,414]
            test: Identifier[389,394] name="inner"
            consequent: ExpressionStatement[396,414]
              expression: CallExpression[396,413]
                callee: MemberExpression[396,404]
                  object: Identifier[396,399] name="log"
                  property: Identifier[400,404] name="push"
                arguments: BinaryExpression[405,412] operator="+"
                  left: Literal[405,408] value="f" raw="\"f\""
                  right: Identifier[411,412] name="k"
  body[3]: ExpressionStatement[417,432]
    expression: CallExpression[417,431]
      callee: Identifier[417,424] name="swapped"
      arguments: Literal[425,430] value=false raw="false"
  body[4]: ExpressionStatement[433,447]
    expression: CallExpression[433,446]
      callee: Identifier[433,440] name="swapped"
      arguments: Literal[441,445] value=true raw="true"
  body[5]: ExpressionStatement[448,467]
    expression: CallExpression[448,466]
      callee: Identifier[448,452] name="kept"
      arguments[0]: Literal[453,458] value=false raw="false"
      arguments[1]: Literal[460,465] value=false raw="false"
  body[6]: ExpressionStatement[468,485]
    expression: CallExpression[468,484]
      callee: Identifier[468,472] name="kept"
      arguments[0]: Literal[473,477] value=true raw="true"
      arguments[1]: Literal[479,483] value=true raw="true"
  body[7]: ExpressionStatement[486,504]
    expression: CallExpression[486,503]
      callee: Identifier[486,490] name="kept"
      arguments[0]: Literal[491,495] value=true raw="true"
      arguments[1]: Literal[497,502] value=false raw="false"
  body[8]: ExpressionStatement[505,529]
    expression: CallExpression[505,528]
      callee: MemberExpression[505,516]
        object: Identifier[505,512] name="console"
        property: Identifier[513,516] name="log"
      arguments: CallExpression[517,527]
        callee: MemberExpression[517,525]
          object: Identifier[517,520] name="log"
          property: Identifier[521,525] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function swapped(flag) {
  if (!flag) {
    for (var i = 0; i < 2; i++) log.push("a" + i);
    for (var j = 0; j < 2; j++) log.push("b" + j);
  } else for (var k = 0; k < 2; k++) log.push("c" + k);
}
function kept(flag, inner) {
  if (!flag) {
    for (var i = 0; i < 2; i++) log.push("d" + i);
    for (var j = 0; j < 2; j++) log.push("e" + j);
  } else for (var k = 0; k < 2; k++) if (inner) log.push("f" + k);
}
swapped(false);
swapped(true);
kept(false, false);
kept(true, true);
kept(true, false);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function swapped(flag){if(!flag){for(var i=0;i<2;i++)log.push("a"+i);for(var j=0;j<2;j++)log.push("b"+j)}else for(var k=0;k<2;k++)log.push("c"+k)}function kept(flag,inner){if(!flag){for(var i=0;i<2;i++)log.push("d"+i);for(var j=0;j<2;j++)log.push("e"+j)}else for(var k=0;k<2;k++)if(inner)log.push("f"+k)}swapped(false);swapped(true);kept(false,false);kept(true,true);kept(true,false);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function swapped(flag){if(flag)for(var k=0;k<2;k++)log.push("c"+k);else{for(var i=0;i<2;i++)log.push("a"+i);for(var j=0;j<2;j++)log.push("b"+j)}}function kept(flag,inner){if(!flag){for(var i=0;i<2;i++)log.push("d"+i);for(var j=0;j<2;j++)log.push("e"+j)}else for(var k=0;k<2;k++)if(inner)log.push("f"+k)}swapped(!1),swapped(!0),kept(!1,!1),kept(!0,!0),kept(!0,!1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function swapped(flag){if(flag)for(var k=0;k<2;k++)log.push(`c`+k);else{for(var i=0;i<2;i++)log.push(`a`+i);for(var j=0;j<2;j++)log.push(`b`+j)}}function kept(flag,inner){if(!flag){for(var i=0;i<2;i++)log.push(`d`+i);for(var j=0;j<2;j++)log.push(`e`+j)}else for(var k=0;k<2;k++)if(inner)log.push(`f`+k)}swapped(!1),swapped(!0),kept(!1,!1),kept(!0,!0),kept(!0,!1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function swapped(flag) {
	if (!flag) {
		for (var i = 0; i < 2; i++) log.push("a" + i);
		for (var j = 0; j < 2; j++) log.push("b" + j);
	} else for (var k = 0; k < 2; k++) log.push("c" + k);
}
function kept(flag, inner) {
	if (!flag) {
		for (var i = 0; i < 2; i++) log.push("d" + i);
		for (var j = 0; j < 2; j++) log.push("e" + j);
	} else for (var k = 0; k < 2; k++) if (inner) log.push("f" + k);
}
swapped(false);
swapped(true);
kept(false, false);
kept(true, true);
kept(true, false);
console.log(log.join());

```
