## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,26] )[26,27] {[28,29] if[31,33] ([34,35] name[35,36] )[36,37] {[38,39] if[42,44] ([45,46] name[46,47] )[47,48] return[49,55] name[56,57] ;[57,58] return[61,67] ;[67,68] }[70,71] return[73,79] name[80,81] ;[81,82] }[83,84] function[85,93] name[94,104] ([104,105] name[105,106] ,[106,107] name[108,109] ,[109,110] name[111,112] ,[112,113] name[114,115] )[115,116] {[117,118] if[120,122] ([123,124] name[124,125] )[125,126] {[127,128] if[131,133] ([134,135] name[135,136] )[136,137] return[138,144] name[145,146] ;[146,147] else[150,154] return[155,161] ;[161,162] }[164,165] return[167,173] name[174,175] ;[175,176] }[177,178] function[179,187] name[188,200] ([200,201] name[201,202] ,[202,203] name[204,205] ,[205,206] name[207,212] )[212,213] {[214,215] if[217,219] ([220,221] name[221,222] )[222,223] {[224,225] if[228,230] ([231,232] name[232,233] )[233,234] return[235,241] name[242,247] ([247,248] )[248,249] ;[249,250] return[253,259] ;[259,260] }[262,263] return[265,271] name[272,277] ([277,278] )[278,279] ;[279,280] }[281,282] name[283,288] function[289,297] *[297,298] name[299,310] ([310,311] name[311,312] ,[312,313] name[314,315] ,[315,316] name[317,318] ,[318,319] name[320,321] )[321,322] {[323,324] if[326,328] ([329,330] name[330,331] )[331,332] {[333,334] if[337,339] ([340,341] name[341,342] )[342,343] return[344,350] name[351,352] ;[352,353] return[356,362] ;[362,363] }[365,366] return[368,374] name[375,376] ;[376,377] }[378,379] for[380,383] ([384,385] var[385,388] name[389,390] =[391,392] num[393,394] ;[394,395] name[396,397] </>/<=/>=[398,399] num[400,401] ;[401,402] name[403,404] ++/--[404,406] )[406,407] {[408,409] for[411,414] ([415,416] var[416,419] name[420,421] =[422,423] num[424,425] ;[425,426] name[427,428] </>/<=/>=[429,430] num[431,432] ;[432,433] name[434,435] ++/--[435,437] )[437,438] {[439,440] name[443,450] .[450,451] name[451,454] ([454,455] name[455,461] ([461,462] name[462,463] ,[463,464] name[465,466] ,[466,467] string[468,473|469,472]="yes" ,[473,474] string[475,479|476,478]="no" )[479,480] )[480,481] ;[481,482] name[485,492] .[492,493] name[493,496] ([496,497] name[497,507] ([507,508] name[508,509] ,[509,510] name[511,512] ,[512,513] string[514,519|515,518]="yes" ,[519,520] string[521,525|522,524]="no" )[525,526] )[526,527] ;[527,528] name[531,538] .[538,539] name[539,542] ([542,543] name[543,555] ([555,556] name[556,557] ,[557,558] name[559,560] ,[560,561] function[562,570] ([571,572] )[572,573] {[574,575] name[579,586] .[586,587] name[587,590] ([590,591] string[591,599|592,598]="effect" )[599,600] ;[600,601] return[605,611] string[612,619|613,618]="value" ;[619,620] }[623,624] )[624,625] )[625,626] ;[626,627] }[629,630] }[631,632] end=633
```

## parses: tree

```
Program[0,633] sourceType="module"
  body[0]: FunctionDeclaration[0,84]
    id: Identifier[9,15] name="choose"
    params[0]: Identifier[16,17] name="d"
    params[1]: Identifier[19,20] name="a"
    params[2]: Identifier[22,23] name="b"
    params[3]: Identifier[25,26] name="c"
    body: BlockStatement[28,84]
      body[0]: IfStatement[31,71]
        test: Identifier[35,36] name="d"
        consequent: BlockStatement[38,71]
          body[0]: IfStatement[42,58]
            test: Identifier[46,47] name="a"
            consequent: ReturnStatement[49,58]
              argument: Identifier[56,57] name="b"
          body[1]: ReturnStatement[61,68]
      body[1]: ReturnStatement[73,82]
        argument: Identifier[80,81] name="c"
  body[1]: FunctionDeclaration[85,178]
    id: Identifier[94,104] name="chooseElse"
    params[0]: Identifier[105,106] name="d"
    params[1]: Identifier[108,109] name="a"
    params[2]: Identifier[111,112] name="b"
    params[3]: Identifier[114,115] name="c"
    body: BlockStatement[117,178]
      body[0]: IfStatement[120,165]
        test: Identifier[124,125] name="d"
        consequent: BlockStatement[127,165]
          body: IfStatement[131,162]
            test: Identifier[135,136] name="a"
            consequent: ReturnStatement[138,147]
              argument: Identifier[145,146] name="b"
            alternate: ReturnStatement[155,162]
      body[1]: ReturnStatement[167,176]
        argument: Identifier[174,175] name="c"
  body[2]: FunctionDeclaration[179,282]
    id: Identifier[188,200] name="chooseEffect"
    params[0]: Identifier[201,202] name="d"
    params[1]: Identifier[204,205] name="a"
    params[2]: Identifier[207,212] name="value"
    body: BlockStatement[214,282]
      body[0]: IfStatement[217,263]
        test: Identifier[221,222] name="d"
        consequent: BlockStatement[224,263]
          body[0]: IfStatement[228,250]
            test: Identifier[232,233] name="a"
            consequent: ReturnStatement[235,250]
              argument: CallExpression[242,249]
                callee: Identifier[242,247] name="value"
          body[1]: ReturnStatement[253,260]
      body[1]: ReturnStatement[265,280]
        argument: CallExpression[272,279]
          callee: Identifier[272,277] name="value"
  body[3]: FunctionDeclaration[283,379] generator async
    id: Identifier[299,310] name="chooseAsync"
    params[0]: Identifier[311,312] name="d"
    params[1]: Identifier[314,315] name="a"
    params[2]: Identifier[317,318] name="b"
    params[3]: Identifier[320,321] name="c"
    body: BlockStatement[323,379]
      body[0]: IfStatement[326,366]
        test: Identifier[330,331] name="d"
        consequent: BlockStatement[333,366]
          body[0]: IfStatement[337,353]
            test: Identifier[341,342] name="a"
            consequent: ReturnStatement[344,353]
              argument: Identifier[351,352] name="b"
          body[1]: ReturnStatement[356,363]
      body[1]: ReturnStatement[368,377]
        argument: Identifier[375,376] name="c"
  body[4]: ForStatement[380,632]
    init: VariableDeclaration[385,394] kind="var"
      declarations: VariableDeclarator[389,394]
        id: Identifier[389,390] name="d"
        init: Literal[393,394] value=0 raw="0"
    test: BinaryExpression[396,401] operator="<"
      left: Identifier[396,397] name="d"
      right: Literal[400,401] value=2 raw="2"
    update: UpdateExpression[403,406] operator="++"
      argument: Identifier[403,404] name="d"
    body: BlockStatement[408,632]
      body: ForStatement[411,630]
        init: VariableDeclaration[416,425] kind="var"
          declarations: VariableDeclarator[420,425]
            id: Identifier[420,421] name="a"
            init: Literal[424,425] value=0 raw="0"
        test: BinaryExpression[427,432] operator="<"
          left: Identifier[427,428] name="a"
          right: Literal[431,432] value=2 raw="2"
        update: UpdateExpression[434,437] operator="++"
          argument: Identifier[434,435] name="a"
        body: BlockStatement[439,630]
          body[0]: ExpressionStatement[443,482]
            expression: CallExpression[443,481]
              callee: MemberExpression[443,454]
                object: Identifier[443,450] name="console"
                property: Identifier[451,454] name="log"
              arguments: CallExpression[455,480]
                callee: Identifier[455,461] name="choose"
                arguments[0]: Identifier[462,463] name="d"
                arguments[1]: Identifier[465,466] name="a"
                arguments[2]: Literal[468,473] value="yes" raw="\"yes\""
                arguments[3]: Literal[475,479] value="no" raw="\"no\""
          body[1]: ExpressionStatement[485,528]
            expression: CallExpression[485,527]
              callee: MemberExpression[485,496]
                object: Identifier[485,492] name="console"
                property: Identifier[493,496] name="log"
              arguments: CallExpression[497,526]
                callee: Identifier[497,507] name="chooseElse"
                arguments[0]: Identifier[508,509] name="d"
                arguments[1]: Identifier[511,512] name="a"
                arguments[2]: Literal[514,519] value="yes" raw="\"yes\""
                arguments[3]: Literal[521,525] value="no" raw="\"no\""
          body[2]: ExpressionStatement[531,627]
            expression: CallExpression[531,626]
              callee: MemberExpression[531,542]
                object: Identifier[531,538] name="console"
                property: Identifier[539,542] name="log"
              arguments: CallExpression[543,625]
                callee: Identifier[543,555] name="chooseEffect"
                arguments[0]: Identifier[556,557] name="d"
                arguments[1]: Identifier[559,560] name="a"
                arguments[2]: FunctionExpression[562,624]
                  body: BlockStatement[574,624]
                    body[0]: ExpressionStatement[579,601]
                      expression: CallExpression[579,600]
                        callee: MemberExpression[579,590]
                          object: Identifier[579,586] name="console"
                          property: Identifier[587,590] name="log"
                        arguments: Literal[591,599] value="effect" raw="\"effect\""
                    body[1]: ReturnStatement[605,620]
                      argument: Literal[612,619] value="value" raw="\"value\""
```

## prints {"mode":"beautify"}: code

```
function choose(d, a, b, c) {
  if (d) {
    if (a) return b;
    return;
  }
  return c;
}
function chooseElse(d, a, b, c) {
  if (d) {
    if (a) return b; else return;
  }
  return c;
}
function chooseEffect(d, a, value) {
  if (d) {
    if (a) return value();
    return;
  }
  return value();
}
async function* chooseAsync(d, a, b, c) {
  if (d) {
    if (a) return b;
    return;
  }
  return c;
}
for (var d = 0; d < 2; d++) {
  for (var a = 0; a < 2; a++) {
    console.log(choose(d, a, "yes", "no"));
    console.log(chooseElse(d, a, "yes", "no"));
    console.log(
      chooseEffect(
        d,
        a,
        function () {
          console.log("effect");
          return "value";
        }
      )
    );
  }
}
```

## prints {"mode":"minify"}: code

```
function choose(d,a,b,c){if(d){if(a)return b;return}return c}function chooseElse(d,a,b,c){if(d){if(a)return b;else return}return c}function chooseEffect(d,a,value){if(d){if(a)return value();return}return value()}async function*chooseAsync(d,a,b,c){if(d){if(a)return b;return}return c}for(var d=0;d<2;d++){for(var a=0;a<2;a++){console.log(choose(d,a,"yes","no"));console.log(chooseElse(d,a,"yes","no"));console.log(chooseEffect(d,a,function(){console.log("effect");return"value"}))}}
```

## prints {"mode":"minify","compress":{"inline":false,"unused":false},"mangle":false}: code

```
function choose(d,a,b,c){return d?a?b:void 0:c}function chooseElse(d,a,b,c){return d?a?b:void 0:c}function chooseEffect(d,a,value){return d?a?value():void 0:value()}async function*chooseAsync(d,a,b,c){if(d){if(a)return b;return}return c}for(var d=0;d<2;d++)for(var a=0;a<2;a++)console.log(choose(d,a,"yes","no")),console.log(chooseElse(d,a,"yes","no")),console.log(chooseEffect(d,a,function(){return console.log("effect"),"value"}));
```

## prints {"mode":"copy"}: code

```
function choose(d, a, b, c) {
	if (d) {
		if (a) return b;
		return;
	}
	return c;
}
function chooseElse(d, a, b, c) {
	if (d) {
		if (a) return b;
		else return;
	}
	return c;
}
function chooseEffect(d, a, value) {
	if (d) {
		if (a) return value();
		return;
	}
	return value();
}
async function* chooseAsync(d, a, b, c) {
	if (d) {
		if (a) return b;
		return;
	}
	return c;
}
for (var d = 0; d < 2; d++) {
	for (var a = 0; a < 2; a++) {
		console.log(choose(d, a, "yes", "no"));
		console.log(chooseElse(d, a, "yes", "no"));
		console.log(chooseEffect(d, a, function () {
			console.log("effect");
			return "value";
		}));
	}
}

```
