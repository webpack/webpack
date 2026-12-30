## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,154|81,154|79,81]// comment[155,196|157,196|155,157]// function[197,205] name[206,210] ([210,211] name[211,216] )[216,217] {[218,219] name[221,228] .[228,229] name[229,232] ([232,233] string[233,239|234,238]="seen" ,[239,240] name[241,246] )[246,247] ;[247,248] return[250,256] name[257,262] ;[262,263] }[264,265] function[266,274] name[275,280] ([280,281] name[281,282] )[282,283] {[284,285] do[287,289] {[290,291] switch[294,300] ([301,302] name[302,306] ([306,307] name[307,308] )[308,309] )[309,310] {[311,312] case[316,320] num[321,322] :[322,323] continue[328,336] ;[336,337] }[340,341] }[343,344] while[345,350] ([351,352] false[352,357] )[357,358] ;[358,359] name[361,368] .[368,369] name[369,372] ([372,373] string[373,380|374,379]="after" ,[380,381] name[382,383] )[383,384] ;[384,385] }[386,387] name[388,393] ([393,394] num[394,395] )[395,396] ;[396,397] name[398,403] ([403,404] num[404,405] )[405,406] ;[406,407] function[408,416] name[417,423] ([423,424] name[424,425] )[425,426] {[427,428] for[430,433] ([434,435] var[435,438] name[439,440] =[441,442] num[443,444] ;[444,445] name[446,447] </>/<=/>=[448,449] num[450,451] ;[451,452] name[453,454] ++/--[454,456] )[456,457] {[458,459] name[462,469] .[469,470] name[470,473] ([473,474] string[474,481|475,480]="start" ,[481,482] name[483,484] )[484,485] ;[485,486] do[489,491] {[492,493] switch[497,503] ([504,505] name[505,509] ([509,510] name[510,511] )[511,512] )[512,513] {[514,515] case[520,524] num[525,526] :[526,527] break[533,538] ;[538,539] }[543,544] }[547,548] while[549,554] ([555,556] num[556,557] )[557,558] ;[558,559] name[562,569] .[569,570] name[570,573] ([573,574] string[574,580|575,579]="loop" ,[580,581] name[582,583] )[583,584] ;[584,585] }[587,588] }[589,590] name[591,597] ([597,598] num[598,599] )[599,600] ;[600,601] name[602,608] ([608,609] num[609,610] )[610,611] ;[611,612] end=613
```

## parses: tree

```
Program[0,613] sourceType="module"
  body[0]: FunctionDeclaration[197,265]
    id: Identifier[206,210] name="seen"
    params: Identifier[211,216] name="value"
    body: BlockStatement[218,265]
      body[0]: ExpressionStatement[221,248]
        expression: CallExpression[221,247]
          callee: MemberExpression[221,232]
            object: Identifier[221,228] name="console"
            property: Identifier[229,232] name="log"
          arguments[0]: Literal[233,239] value="seen" raw="\"seen\""
          arguments[1]: Identifier[241,246] name="value"
      body[1]: ReturnStatement[250,263]
        argument: Identifier[257,262] name="value"
  body[1]: FunctionDeclaration[266,387]
    id: Identifier[275,280] name="jumps"
    params: Identifier[281,282] name="a"
    body: BlockStatement[284,387]
      body[0]: DoWhileStatement[287,359]
        body: BlockStatement[290,344]
          body: SwitchStatement[294,341]
            discriminant: CallExpression[302,309]
              callee: Identifier[302,306] name="seen"
              arguments: Identifier[307,308] name="a"
            cases: SwitchCase[316,337]
              test: Literal[321,322] value=1 raw="1"
              consequent: ContinueStatement[328,337]
        test: Literal[352,357] value=false raw="false"
      body[1]: ExpressionStatement[361,385]
        expression: CallExpression[361,384]
          callee: MemberExpression[361,372]
            object: Identifier[361,368] name="console"
            property: Identifier[369,372] name="log"
          arguments[0]: Literal[373,380] value="after" raw="\"after\""
          arguments[1]: Identifier[382,383] name="a"
  body[2]: ExpressionStatement[388,397]
    expression: CallExpression[388,396]
      callee: Identifier[388,393] name="jumps"
      arguments: Literal[394,395] value=1 raw="1"
  body[3]: ExpressionStatement[398,407]
    expression: CallExpression[398,406]
      callee: Identifier[398,403] name="jumps"
      arguments: Literal[404,405] value=2 raw="2"
  body[4]: FunctionDeclaration[408,590]
    id: Identifier[417,423] name="nested"
    params: Identifier[424,425] name="a"
    body: BlockStatement[427,590]
      body: ForStatement[430,588]
        init: VariableDeclaration[435,444] kind="var"
          declarations: VariableDeclarator[439,444]
            id: Identifier[439,440] name="i"
            init: Literal[443,444] value=0 raw="0"
        test: BinaryExpression[446,451] operator="<"
          left: Identifier[446,447] name="i"
          right: Literal[450,451] value=2 raw="2"
        update: UpdateExpression[453,456] operator="++"
          argument: Identifier[453,454] name="i"
        body: BlockStatement[458,588]
          body[0]: ExpressionStatement[462,486]
            expression: CallExpression[462,485]
              callee: MemberExpression[462,473]
                object: Identifier[462,469] name="console"
                property: Identifier[470,473] name="log"
              arguments[0]: Literal[474,481] value="start" raw="\"start\""
              arguments[1]: Identifier[483,484] name="i"
          body[1]: DoWhileStatement[489,559]
            body: BlockStatement[492,548]
              body: SwitchStatement[497,544]
                discriminant: CallExpression[505,512]
                  callee: Identifier[505,509] name="seen"
                  arguments: Identifier[510,511] name="a"
                cases: SwitchCase[520,539]
                  test: Literal[525,526] value=1 raw="1"
                  consequent: BreakStatement[533,539]
            test: Literal[556,557] value=0 raw="0"
          body[2]: ExpressionStatement[562,585]
            expression: CallExpression[562,584]
              callee: MemberExpression[562,573]
                object: Identifier[562,569] name="console"
                property: Identifier[570,573] name="log"
              arguments[0]: Literal[574,580] value="loop" raw="\"loop\""
              arguments[1]: Identifier[582,583] name="i"
  body[5]: ExpressionStatement[591,601]
    expression: CallExpression[591,600]
      callee: Identifier[591,597] name="nested"
      arguments: Literal[598,599] value=1 raw="1"
  body[6]: ExpressionStatement[602,612]
    expression: CallExpression[602,611]
      callee: Identifier[602,608] name="nested"
      arguments: Literal[609,610] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function seen(value) {
  console.log("seen", value);
  return value;
}
function jumps(a) {
  do {
    switch (seen(a)) {
      case 1:
        continue;
    }
  } while (false);
  console.log("after", a);
}
jumps(1);
jumps(2);
function nested(a) {
  for (var i = 0; i < 2; i++) {
    console.log("start", i);
    do {
      switch (seen(a)) {
        case 1:
          break;
      }
    } while (0);
    console.log("loop", i);
  }
}
nested(1);
nested(2);
```

## prints {"mode":"minify"}: code

```
function seen(value){console.log("seen",value);return value}function jumps(a){do{switch(seen(a)){case 1:continue}}while(false);console.log("after",a)}jumps(1);jumps(2);function nested(a){for(var i=0;i<2;i++){console.log("start",i);do{switch(seen(a)){case 1:break}}while(0);console.log("loop",i)}}nested(1);nested(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function seen(value){return console.log("seen",value),value}function jumps(a){seen(a),console.log("after",a)}jumps(1),jumps(2);function nested(a){for(var i=0;i<2;i++)console.log("start",i),seen(a),console.log("loop",i)}nested(1),nested(2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function seen(value){return console.log("seen",value),value}function jumps(a){seen(a),console.log("after",a)}jumps(1),jumps(2);function nested(a){for(var i=0;i<2;i++)console.log("start",i),seen(a),console.log("loop",i)}nested(1),nested(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){return console.log("seen",e),e}function o(o){e(o),console.log("after",o)}o(1),o(2);function n(o){for(var n=0;n<2;n++)console.log("start",n),e(o),console.log("loop",n)}n(1),n(2);
```

## prints {"mode":"copy"}: code

```
// A `do` testing false runs its body once where it is, as where no `break` or
// `continue` prints in it: a `switch` that goes takes its jumps along, and
// both join the expressions around them.
function seen(value) {
	console.log("seen", value);
	return value;
}
function jumps(a) {
	do {
		switch (seen(a)) {
			case 1:
				continue;
		}
	} while (false);
	console.log("after", a);
}
jumps(1);
jumps(2);
function nested(a) {
	for (var i = 0; i < 2; i++) {
		console.log("start", i);
		do {
			switch (seen(a)) {
				case 1:
					break;
			}
		} while (0);
		console.log("loop", i);
	}
}
nested(1);
nested(2);

```
