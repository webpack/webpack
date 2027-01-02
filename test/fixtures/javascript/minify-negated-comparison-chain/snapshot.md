## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] ,[16,17] name[18,19] ,[19,20] name[21,22] ,[22,23] name[24,25] ,[25,26] name[27,28] ,[28,29] name[30,31] )[31,32] {[33,34] if[36,38] ([39,40] !/~[40,41] ([41,42] ([42,43] name[43,44] ==/!=/===/!==[45,47] name[48,49] ||[50,52] name[53,54] ==/!=/===/!==[55,57] name[58,59] )[59,60] &&[61,63] name[64,65] ==/!=/===/!==[66,68] name[69,70] )[70,71] )[71,72] throw[73,78] string[79,85|80,84]="miss" ;[85,86] return[88,94] string[95,102|96,101]="match" ;[102,103] }[104,105] function[106,114] name[115,125] ([125,126] name[126,127] ,[127,128] name[129,130] ,[130,131] name[132,133] ,[133,134] name[135,136] ,[136,137] name[138,139] ,[139,140] name[141,142] )[142,143] {[144,145] if[147,149] ([150,151] !/~[151,152] ([152,153] ([153,154] name[154,155] </>/<=/>=[156,157] name[158,159] ||[160,162] name[163,164] </>/<=/>=[165,166] name[167,168] )[168,169] &&[170,172] name[173,174] </>/<=/>=[175,176] name[177,178] )[178,179] )[179,180] throw[181,186] string[187,193|188,192]="miss" ;[193,194] return[196,202] string[203,210|204,209]="match" ;[210,211] }[212,213] for[214,217] ([218,219] var[219,222] name[223,229] name[230,232] [[233,234] [[236,237] num[237,238] ,[238,239] num[240,241] ,[241,242] num[243,244] ,[244,245] num[246,247] ,[247,248] num[249,250] ,[250,251] num[252,253] ][253,254] ,[254,255] [[257,258] num[258,259] ,[259,260] num[261,262] ,[262,263] num[264,265] ,[265,266] num[267,268] ,[268,269] num[270,271] ,[271,272] num[273,274] ][274,275] ,[275,276] [[278,279] name[279,282] ,[282,283] num[284,285] ,[285,286] num[287,288] ,[288,289] num[290,291] ,[291,292] num[293,294] ,[294,295] num[296,297] ][297,298] ,[298,299] [[301,302] {[302,303] name[304,311] ([311,312] )[312,313] {[314,315] name[316,323] .[323,324] name[324,327] ([327,328] string[328,337|329,336]="convert" )[337,338] ;[338,339] return[340,346] num[347,348] ;[348,349] }[350,351] }[352,353] ,[353,354] num[355,356] ,[356,357] num[358,359] ,[359,360] num[361,362] ,[362,363] num[364,365] ,[365,366] num[367,368] ][368,369] ][370,371] )[371,372] {[373,374] try[376,379] {[380,381] name[382,389] .[389,390] name[390,393] ([393,394] name[394,399] ([399,400] ...[400,403] name[403,409] )[409,410] )[410,411] ;[411,412] }[413,414] catch[415,420] ([421,422] name[422,427] )[427,428] {[429,430] name[431,438] .[438,439] name[439,442] ([442,443] name[443,448] )[448,449] ;[449,450] }[451,452] try[454,457] {[458,459] name[460,467] .[467,468] name[468,471] ([471,472] name[472,482] ([482,483] ...[483,486] name[486,492] )[492,493] )[493,494] ;[494,495] }[496,497] catch[498,503] ([504,505] name[505,510] )[510,511] {[512,513] name[514,521] .[521,522] name[522,525] ([525,526] name[526,531] )[531,532] ;[532,533] }[534,535] }[536,537] end=538
```

## parses: tree

```
Program[0,538] sourceType="module"
  body[0]: FunctionDeclaration[0,105]
    id: Identifier[9,14] name="check"
    params[0]: Identifier[15,16] name="a"
    params[1]: Identifier[18,19] name="b"
    params[2]: Identifier[21,22] name="c"
    params[3]: Identifier[24,25] name="d"
    params[4]: Identifier[27,28] name="e"
    params[5]: Identifier[30,31] name="f"
    body: BlockStatement[33,105]
      body[0]: IfStatement[36,86]
        test: UnaryExpression[40,71] prefix operator="!"
          argument: LogicalExpression[42,70] operator="&&"
            left: LogicalExpression[43,59] operator="||"
              left: BinaryExpression[43,49] operator="=="
                left: Identifier[43,44] name="a"
                right: Identifier[48,49] name="b"
              right: BinaryExpression[53,59] operator="=="
                left: Identifier[53,54] name="c"
                right: Identifier[58,59] name="d"
            right: BinaryExpression[64,70] operator="=="
              left: Identifier[64,65] name="e"
              right: Identifier[69,70] name="f"
        consequent: ThrowStatement[73,86]
          argument: Literal[79,85] value="miss" raw="\"miss\""
      body[1]: ReturnStatement[88,103]
        argument: Literal[95,102] value="match" raw="\"match\""
  body[1]: FunctionDeclaration[106,213]
    id: Identifier[115,125] name="relational"
    params[0]: Identifier[126,127] name="a"
    params[1]: Identifier[129,130] name="b"
    params[2]: Identifier[132,133] name="c"
    params[3]: Identifier[135,136] name="d"
    params[4]: Identifier[138,139] name="e"
    params[5]: Identifier[141,142] name="f"
    body: BlockStatement[144,213]
      body[0]: IfStatement[147,194]
        test: UnaryExpression[151,179] prefix operator="!"
          argument: LogicalExpression[153,178] operator="&&"
            left: LogicalExpression[154,168] operator="||"
              left: BinaryExpression[154,159] operator="<"
                left: Identifier[154,155] name="a"
                right: Identifier[158,159] name="b"
              right: BinaryExpression[163,168] operator="<"
                left: Identifier[163,164] name="c"
                right: Identifier[167,168] name="d"
            right: BinaryExpression[173,178] operator="<"
              left: Identifier[173,174] name="e"
              right: Identifier[177,178] name="f"
        consequent: ThrowStatement[181,194]
          argument: Literal[187,193] value="miss" raw="\"miss\""
      body[1]: ReturnStatement[196,211]
        argument: Literal[203,210] value="match" raw="\"match\""
  body[2]: ForOfStatement[214,537]
    left: VariableDeclaration[219,229] kind="var"
      declarations: VariableDeclarator[223,229]
        id: Identifier[223,229] name="values"
    right: ArrayExpression[233,371]
      elements[0]: ArrayExpression[236,254]
        elements[0]: Literal[237,238] value=1 raw="1"
        elements[1]: Literal[240,241] value=1 raw="1"
        elements[2]: Literal[243,244] value=2 raw="2"
        elements[3]: Literal[246,247] value=3 raw="3"
        elements[4]: Literal[249,250] value=4 raw="4"
        elements[5]: Literal[252,253] value=4 raw="4"
      elements[1]: ArrayExpression[257,275]
        elements[0]: Literal[258,259] value=1 raw="1"
        elements[1]: Literal[261,262] value=2 raw="2"
        elements[2]: Literal[264,265] value=3 raw="3"
        elements[3]: Literal[267,268] value=3 raw="3"
        elements[4]: Literal[270,271] value=4 raw="4"
        elements[5]: Literal[273,274] value=5 raw="5"
      elements[2]: ArrayExpression[278,298]
        elements[0]: Identifier[279,282] name="NaN"
        elements[1]: Literal[284,285] value=0 raw="0"
        elements[2]: Literal[287,288] value=2 raw="2"
        elements[3]: Literal[290,291] value=3 raw="3"
        elements[4]: Literal[293,294] value=4 raw="4"
        elements[5]: Literal[296,297] value=4 raw="4"
      elements[3]: ArrayExpression[301,369]
        elements[0]: ObjectExpression[302,353]
          properties: Property[304,351] method kind="init"
            key: Identifier[304,311] name="valueOf"
            value: FunctionExpression[311,351]
              body: BlockStatement[314,351]
                body[0]: ExpressionStatement[316,339]
                  expression: CallExpression[316,338]
                    callee: MemberExpression[316,327]
                      object: Identifier[316,323] name="console"
                      property: Identifier[324,327] name="log"
                    arguments: Literal[328,337] value="convert" raw="\"convert\""
                body[1]: ReturnStatement[340,349]
                  argument: Literal[347,348] value=1 raw="1"
        elements[1]: Literal[355,356] value=1 raw="1"
        elements[2]: Literal[358,359] value=2 raw="2"
        elements[3]: Literal[361,362] value=3 raw="3"
        elements[4]: Literal[364,365] value=4 raw="4"
        elements[5]: Literal[367,368] value=4 raw="4"
    body: BlockStatement[373,537]
      body[0]: TryStatement[376,452]
        block: BlockStatement[380,414]
          body: ExpressionStatement[382,412]
            expression: CallExpression[382,411]
              callee: MemberExpression[382,393]
                object: Identifier[382,389] name="console"
                property: Identifier[390,393] name="log"
              arguments: CallExpression[394,410]
                callee: Identifier[394,399] name="check"
                arguments: SpreadElement[400,409]
                  argument: Identifier[403,409] name="values"
        handler: CatchClause[415,452]
          param: Identifier[422,427] name="error"
          body: BlockStatement[429,452]
            body: ExpressionStatement[431,450]
              expression: CallExpression[431,449]
                callee: MemberExpression[431,442]
                  object: Identifier[431,438] name="console"
                  property: Identifier[439,442] name="log"
                arguments: Identifier[443,448] name="error"
      body[1]: TryStatement[454,535]
        block: BlockStatement[458,497]
          body: ExpressionStatement[460,495]
            expression: CallExpression[460,494]
              callee: MemberExpression[460,471]
                object: Identifier[460,467] name="console"
                property: Identifier[468,471] name="log"
              arguments: CallExpression[472,493]
                callee: Identifier[472,482] name="relational"
                arguments: SpreadElement[483,492]
                  argument: Identifier[486,492] name="values"
        handler: CatchClause[498,535]
          param: Identifier[505,510] name="error"
          body: BlockStatement[512,535]
            body: ExpressionStatement[514,533]
              expression: CallExpression[514,532]
                callee: MemberExpression[514,525]
                  object: Identifier[514,521] name="console"
                  property: Identifier[522,525] name="log"
                arguments: Identifier[526,531] name="error"
```

## prints {"mode":"beautify"}: code

```
function check(a, b, c, d, e, f) {
  if (!((a == b || c == d) && e == f)) throw "miss";
  return "match";
}
function relational(a, b, c, d, e, f) {
  if (!((a < b || c < d) && e < f)) throw "miss";
  return "match";
}
for (
  var values of [
    [1, 1, 2, 3, 4, 4],
    [1, 2, 3, 3, 4, 5],
    [NaN, 0, 2, 3, 4, 4],
    [
      {
        valueOf() {
          console.log("convert");
          return 1;
        },
      },
      1,
      2,
      3,
      4,
      4
    ]
  ]
) {
  try {
    console.log(check(...values));
  } catch (error) {
    console.log(error);
  }
  try {
    console.log(relational(...values));
  } catch (error) {
    console.log(error);
  }
}
```

## prints {"mode":"minify"}: code

```
function check(a,b,c,d,e,f){if(!((a==b||c==d)&&e==f))throw"miss";return"match"}function relational(a,b,c,d,e,f){if(!((a<b||c<d)&&e<f))throw"miss";return"match"}for(var values of[[1,1,2,3,4,4],[1,2,3,3,4,5],[NaN,0,2,3,4,4],[{valueOf(){console.log("convert");return 1}},1,2,3,4,4]]){try{console.log(check(...values))}catch(error){console.log(error)}try{console.log(relational(...values))}catch(error){console.log(error)}}
```

## prints {"mode":"minify","module":false,"mangle":false}: code

```
function check(a,b,c,d,e,f){if(a!=b&&c!=d||e!=f)throw"miss";return"match"}function relational(a,b,c,d,e,f){if(!((a<b||c<d)&&e<f))throw"miss";return"match"}for(var values of[[1,1,2,3,4,4],[1,2,3,3,4,5],[NaN,0,2,3,4,4],[{valueOf:()=>(console.log("convert"),1)},1,2,3,4,4]]){try{console.log(check(...values))}catch(error){console.log(error)}try{console.log(relational(...values))}catch(error){console.log(error)}}
```

## prints {"mode":"minify","module":false,"mangle":true}: code

```
function check(o,r,e,c,a,l){if(o!=r&&e!=c||a!=l)throw"miss";return"match"}function relational(o,r,e,c,a,l){if(!((o<r||e<c)&&a<l))throw"miss";return"match"}for(var values of[[1,1,2,3,4,4],[1,2,3,3,4,5],[NaN,0,2,3,4,4],[{valueOf:()=>(console.log("convert"),1)},1,2,3,4,4]]){try{console.log(check(...values))}catch(o){console.log(o)}try{console.log(relational(...values))}catch(o){console.log(o)}}
```

## prints {"mode":"copy"}: code

```
function check(a, b, c, d, e, f) {
	if (!((a == b || c == d) && e == f)) throw "miss";
	return "match";
}
function relational(a, b, c, d, e, f) {
	if (!((a < b || c < d) && e < f)) throw "miss";
	return "match";
}
for (var values of [
	[1, 1, 2, 3, 4, 4],
	[1, 2, 3, 3, 4, 5],
	[NaN, 0, 2, 3, 4, 4],
	[{ valueOf() { console.log("convert"); return 1; } }, 1, 2, 3, 4, 4]
]) {
	try { console.log(check(...values)); } catch (error) { console.log(error); }
	try { console.log(relational(...values)); } catch (error) { console.log(error); }
}

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false}: code

```
function check(a,b,c,d,e,f){if(a!=b&&c!=d||e!=f)throw"miss";return"match"}function relational(a,b,c,d,e,f){if(!((a<b||c<d)&&e<f))throw"miss";return"match"}for(var values of[[1,1,2,3,4,4],[1,2,3,3,4,5],[NaN,0,2,3,4,4],[{valueOf:()=>(console.log("convert"),1)},1,2,3,4,4]]){try{console.log(check(...values))}catch(error){console.log(error)}try{console.log(relational(...values))}catch(error){console.log(error)}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"map":true}: code

```
function check(a,b,c,d,e,f){if(a!=b&&c!=d||e!=f)throw"miss";return"match"}function relational(a,b,c,d,e,f){if(!((a<b||c<d)&&e<f))throw"miss";return"match"}for(var values of[[1,1,2,3,4,4],[1,2,3,3,4,5],[NaN,0,2,3,4,4],[{valueOf:()=>(console.log("convert"),1)},1,2,3,4,4]]){try{console.log(check(...values))}catch(error){console.log(error)}try{console.log(relational(...values))}catch(error){console.log(error)}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"map":true}: map

```
1:0 function  <- 1:0
1:9 check( <- 1:9 check
1:15 a, <- 1:15 a
1:17 b, <- 1:18 b
1:19 c, <- 1:21 c
1:21 d, <- 1:24 d
1:23 e, <- 1:27 e
1:25 f){ <- 1:30 f
1:28 if( <- 2:1
1:31 a!= <- 2:8 a
1:34 b&& <- 2:13 b
1:37 c!= <- 2:18 c
1:40 d|| <- 2:23 d
1:43 e!= <- 2:29 e
1:46 f) <- 2:34 f
1:48 throw <- 2:38
1:53 "miss"; <- 2:44
1:60 return <- 3:1
1:66 "match"} <- 3:8
1:74 function  <- 5:0
1:83 relational( <- 5:9 relational
1:94 a, <- 5:20 a
1:96 b, <- 5:23 b
1:98 c, <- 5:26 c
1:100 d, <- 5:29 d
1:102 e, <- 5:32 e
1:104 f){ <- 5:35 f
1:107 if( <- 6:1
1:110 ! <- 6:5
1:111 ( <- 6:7
1:112 ( <- 6:8
1:113 a< <- 6:8 a
1:115 b|| <- 6:12 b
1:118 c< <- 6:17 c
1:120 d)&& <- 6:21 d
1:124 e< <- 6:27 e
1:126 f)) <- 6:31 f
1:129 throw <- 6:35
1:134 "miss"; <- 6:41
1:141 return <- 7:1
1:147 "match"} <- 7:8
1:155 for( <- 9:0
1:159 var  <- 9:5
1:163 values of <- 9:9 values
1:172 [ <- 9:19
1:173 [ <- 10:1
1:174 1, <- 10:2
1:176 1, <- 10:5
1:178 2, <- 10:8
1:180 3, <- 10:11
1:182 4, <- 10:14
1:184 4], <- 10:17
1:187 [ <- 11:1
1:188 1, <- 11:2
1:190 2, <- 11:5
1:192 3, <- 11:8
1:194 3, <- 11:11
1:196 4, <- 11:14
1:198 5], <- 11:17
1:201 [ <- 12:1
1:202 NaN, <- 12:2 NaN
1:206 0, <- 12:7
1:208 2, <- 12:10
1:210 3, <- 12:13
1:212 4, <- 12:16
1:214 4], <- 12:19
1:217 [ <- 13:1
1:218 { <- 13:2
1:219 valueOf: <- 13:4
1:227 ()=> <- 13:11
1:231 ( <- 13:40
1:232 console.log( <- 13:16 console
1:244 "convert"), <- 13:28
1:255 1)}, <- 13:47
1:259 1, <- 13:55
1:261 2, <- 13:58
1:263 3, <- 13:61
1:265 4, <- 13:64
1:267 4]]) <- 13:67
1:271 { <- 14:3
1:272 try <- 15:1
1:275 { <- 15:5
1:276 console.log( <- 15:7 console
1:288 check( <- 15:19 check
1:294 ... <- 15:25
1:297 values))} <- 15:28 values
1:306 catch( <- 15:40
1:312 error){ <- 15:47 error
1:319 console.log( <- 15:56 console
1:331 error)} <- 15:68 error
1:338 try <- 16:1
1:341 { <- 16:5
1:342 console.log( <- 16:7 console
1:354 relational( <- 16:19 relational
1:365 ... <- 16:30
1:368 values))} <- 16:33 values
1:377 catch( <- 16:45
1:383 error){ <- 16:52 error
1:390 console.log( <- 16:61 console
1:402 error)}} <- 16:73 error
```
