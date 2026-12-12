## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,15] )[15,16] {[17,18] for[20,23] ([24,25] var[25,28] name[29,30] =[31,32] num[33,34] ;[34,35] name[36,37] </>/<=/>=[38,39] num[40,41] ;[41,42] name[43,44] ++/--[44,46] )[46,47] switch[50,56] ([57,58] name[58,59] )[59,60] {[61,62] case[66,70] num[71,72] :[72,73] }[76,77] var[79,82] name[83,84] =[85,86] num[87,88] ;[88,89] while[91,96] ([97,98] name[98,99] ++/--[99,101] </>/<=/>=[102,103] num[104,105] )[105,106] switch[109,115] ([116,117] name[117,118] )[118,119] {[120,121] case[125,129] num[130,131] :[131,132] case[136,140] num[141,142] :[142,143] break[148,153] ;[153,154] }[157,158] do[160,162] switch[165,171] ([172,173] name[173,174] )[174,175] {[176,177] default[181,188] :[188,189] }[192,193] while[195,200] ([201,202] name[202,203] ++/--[203,205] </>/<=/>=[206,207] num[208,209] )[209,210] ;[210,211] return[213,219] [[220,221] name[221,222] ,[222,223] name[224,225] ][225,226] ;[226,227] }[228,229] name[230,237] .[237,238] name[238,241] ([241,242] name[242,246] ([246,247] num[247,248] )[248,249] ,[249,250] name[251,255] ([255,256] num[256,257] )[257,258] )[258,259] ;[259,260] function[261,269] name[270,276] ([276,277] name[277,278] ,[278,279] name[280,281] )[281,282] {[283,284] if[286,288] ([289,290] name[290,291] )[291,292] switch[295,301] ([302,303] name[303,304] )[304,305] {[306,307] case[311,315] num[316,317] :[317,318] }[321,322] else[324,328] name[329,336] .[336,337] name[337,340] ([340,341] string[341,347|342,346]="else" )[347,348] ;[348,349] if[351,353] ([354,355] !/~[355,356] name[356,357] )[357,358] name[359,366] .[366,367] name[367,370] ([370,371] string[371,377|372,376]="then" )[377,378] ;[378,379] else[381,385] switch[388,394] ([395,396] name[396,397] )[397,398] {[399,400] }[403,404] }[405,406] name[407,413] ([413,414] num[414,415] ,[415,416] num[417,418] )[418,419] ;[419,420] name[421,427] ([427,428] num[428,429] ,[429,430] num[431,432] )[432,433] ;[433,434] function[435,443] name[444,448] ([448,449] name[449,450] )[450,451] {[452,453] for[455,458] ([459,460] var[460,463] name[464,465] =[466,467] num[468,469] ;[469,470] name[471,472] </>/<=/>=[473,474] num[475,476] ;[476,477] name[478,479] ++/--[479,481] )[481,482] switch[485,491] ([492,493] name[493,494] .[494,495] name[495,496] )[496,497] {[498,499] case[503,507] num[508,509] :[509,510] }[513,514] }[515,516] name[517,521] ([521,522] {[522,523] name[525,528] name[529,530] ([530,531] )[531,532] {[533,534] name[537,544] .[544,545] name[545,548] ([548,549] string[549,554|550,553]="get" )[554,555] ;[555,556] return[559,565] num[566,567] ;[567,568] }[570,571] }[572,573] )[573,574] ;[574,575] end=576
```

## parses: tree

```
Program[0,576] sourceType="module"
  body[0]: FunctionDeclaration[0,229]
    id: Identifier[9,13] name="loop"
    params: Identifier[14,15] name="a"
    body: BlockStatement[17,229]
      body[0]: ForStatement[20,77]
        init: VariableDeclaration[25,34] kind="var"
          declarations: VariableDeclarator[29,34]
            id: Identifier[29,30] name="i"
            init: Literal[33,34] value=0 raw="0"
        test: BinaryExpression[36,41] operator="<"
          left: Identifier[36,37] name="i"
          right: Literal[40,41] value=2 raw="2"
        update: UpdateExpression[43,46] operator="++"
          argument: Identifier[43,44] name="i"
        body: SwitchStatement[50,77]
          discriminant: Identifier[58,59] name="a"
          cases: SwitchCase[66,73]
            test: Literal[71,72] value=1 raw="1"
      body[1]: VariableDeclaration[79,89] kind="var"
        declarations: VariableDeclarator[83,88]
          id: Identifier[83,84] name="j"
          init: Literal[87,88] value=0 raw="0"
      body[2]: WhileStatement[91,158]
        test: BinaryExpression[98,105] operator="<"
          left: UpdateExpression[98,101] operator="++"
            argument: Identifier[98,99] name="j"
          right: Literal[104,105] value=2 raw="2"
        body: SwitchStatement[109,158]
          discriminant: Identifier[117,118] name="a"
          cases[0]: SwitchCase[125,132]
            test: Literal[130,131] value=1 raw="1"
          cases[1]: SwitchCase[136,154]
            test: Literal[141,142] value=2 raw="2"
            consequent: BreakStatement[148,154]
      body[3]: DoWhileStatement[160,211]
        body: SwitchStatement[165,193]
          discriminant: Identifier[173,174] name="a"
          cases: SwitchCase[181,189]
        test: BinaryExpression[202,209] operator="<"
          left: UpdateExpression[202,205] operator="++"
            argument: Identifier[202,203] name="j"
          right: Literal[208,209] value=4 raw="4"
      body[4]: ReturnStatement[213,227]
        argument: ArrayExpression[220,226]
          elements[0]: Identifier[221,222] name="i"
          elements[1]: Identifier[224,225] name="j"
  body[1]: ExpressionStatement[230,260]
    expression: CallExpression[230,259]
      callee: MemberExpression[230,241]
        object: Identifier[230,237] name="console"
        property: Identifier[238,241] name="log"
      arguments[0]: CallExpression[242,249]
        callee: Identifier[242,246] name="loop"
        arguments: Literal[247,248] value=1 raw="1"
      arguments[1]: CallExpression[251,258]
        callee: Identifier[251,255] name="loop"
        arguments: Literal[256,257] value=2 raw="2"
  body[2]: FunctionDeclaration[261,406]
    id: Identifier[270,276] name="branch"
    params[0]: Identifier[277,278] name="a"
    params[1]: Identifier[280,281] name="b"
    body: BlockStatement[283,406]
      body[0]: IfStatement[286,349]
        test: Identifier[290,291] name="b"
        consequent: SwitchStatement[295,322]
          discriminant: Identifier[303,304] name="a"
          cases: SwitchCase[311,318]
            test: Literal[316,317] value=1 raw="1"
        alternate: ExpressionStatement[329,349]
          expression: CallExpression[329,348]
            callee: MemberExpression[329,340]
              object: Identifier[329,336] name="console"
              property: Identifier[337,340] name="log"
            arguments: Literal[341,347] value="else" raw="\"else\""
      body[1]: IfStatement[351,404]
        test: UnaryExpression[355,357] prefix operator="!"
          argument: Identifier[356,357] name="b"
        consequent: ExpressionStatement[359,379]
          expression: CallExpression[359,378]
            callee: MemberExpression[359,370]
              object: Identifier[359,366] name="console"
              property: Identifier[367,370] name="log"
            arguments: Literal[371,377] value="then" raw="\"then\""
        alternate: SwitchStatement[388,404]
          discriminant: Identifier[396,397] name="a"
  body[3]: ExpressionStatement[407,420]
    expression: CallExpression[407,419]
      callee: Identifier[407,413] name="branch"
      arguments[0]: Literal[414,415] value=1 raw="1"
      arguments[1]: Literal[417,418] value=0 raw="0"
  body[4]: ExpressionStatement[421,434]
    expression: CallExpression[421,433]
      callee: Identifier[421,427] name="branch"
      arguments[0]: Literal[428,429] value=1 raw="1"
      arguments[1]: Literal[431,432] value=1 raw="1"
  body[5]: FunctionDeclaration[435,516]
    id: Identifier[444,448] name="kept"
    params: Identifier[449,450] name="o"
    body: BlockStatement[452,516]
      body: ForStatement[455,514]
        init: VariableDeclaration[460,469] kind="var"
          declarations: VariableDeclarator[464,469]
            id: Identifier[464,465] name="i"
            init: Literal[468,469] value=0 raw="0"
        test: BinaryExpression[471,476] operator="<"
          left: Identifier[471,472] name="i"
          right: Literal[475,476] value=1 raw="1"
        update: UpdateExpression[478,481] operator="++"
          argument: Identifier[478,479] name="i"
        body: SwitchStatement[485,514]
          discriminant: MemberExpression[493,496]
            object: Identifier[493,494] name="o"
            property: Identifier[495,496] name="x"
          cases: SwitchCase[503,510]
            test: Literal[508,509] value=1 raw="1"
  body[6]: ExpressionStatement[517,575]
    expression: CallExpression[517,574]
      callee: Identifier[517,521] name="kept"
      arguments: ObjectExpression[522,573]
        properties: Property[525,571] kind="get"
          key: Identifier[529,530] name="x"
          value: FunctionExpression[530,571]
            body: BlockStatement[533,571]
              body[0]: ExpressionStatement[537,556]
                expression: CallExpression[537,555]
                  callee: MemberExpression[537,548]
                    object: Identifier[537,544] name="console"
                    property: Identifier[545,548] name="log"
                  arguments: Literal[549,554] value="get" raw="\"get\""
              body[1]: ReturnStatement[559,568]
                argument: Literal[566,567] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function loop(a) {
  for (var i = 0; i < 2; i++) switch (a) {
    case 1:
  }
  var j = 0;
  while (j++ < 2) switch (a) {
    case 1:
    case 2:
    break;
  }
  do {
    switch (a) {
      default:
    }
  } while (j++ < 4);
  return [i, j];
}
console.log(loop(1), loop(2));
function branch(a, b) {
  if (b) switch (a) {
    case 1:
  } else console.log("else");
  if (!b) console.log("then"); else switch (a) {}
}
branch(1, 0);
branch(1, 1);
function kept(o) {
  for (var i = 0; i < 1; i++) switch (o.x) {
    case 1:
  }
}
kept(
  {
    get x() {
      console.log("get");
      return 1;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
function loop(a){for(var i=0;i<2;i++)switch(a){case 1:}var j=0;while(j++<2)switch(a){case 1:case 2:break}do{switch(a){default:}}while(j++<4);return[i,j]}console.log(loop(1),loop(2));function branch(a,b){if(b)switch(a){case 1:}else console.log("else");if(!b)console.log("then");else switch(a){}}branch(1,0);branch(1,1);function kept(o){for(var i=0;i<1;i++)switch(o.x){case 1:}}kept({get x(){console.log("get");return 1}});
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function loop(a){for(var i=0;i<2;i++);for(var j=0;j++<2;);do{}while(j++<4);return[i,j]}console.log(loop(),loop());function branch(a,b){b||console.log("else"),b||console.log("then")}branch(1,0),branch(1,1),function(o){for(var i=0;i<1;i++)o.x}({get x(){return console.log("get"),1}});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function loop(a){for(var i=0;i<2;i++);for(var j=0;j++<2;);do{}while(j++<4);return[i,j]}console.log(loop(),loop());function branch(a,b){b||console.log("else"),b||console.log("then")}branch(1,0),branch(1,1);function kept(o){for(var i=0;i<1;i++)o.x}kept({get x(){return console.log("get"),1}});
```

## prints {"mode":"copy"}: code

```
function loop(a) {
	for (var i = 0; i < 2; i++)
		switch (a) {
			case 1:
		}
	var j = 0;
	while (j++ < 2)
		switch (a) {
			case 1:
			case 2:
				break;
		}
	do
		switch (a) {
			default:
		}
	while (j++ < 4);
	return [i, j];
}
console.log(loop(1), loop(2));
function branch(a, b) {
	if (b)
		switch (a) {
			case 1:
		}
	else console.log("else");
	if (!b) console.log("then");
	else
		switch (a) {
		}
}
branch(1, 0);
branch(1, 1);
function kept(o) {
	for (var i = 0; i < 1; i++)
		switch (o.x) {
			case 1:
		}
}
kept({
	get x() {
		console.log("get");
		return 1;
	}
});

```
