## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,28] ([28,29] name[29,30] )[30,31] {[32,33] if[35,37] ([38,39] !/~[39,40] ([40,41] typeof[41,47] name[48,60] </>/<=/>=[61,62] string[63,66|64,65]="u" &&[67,69] !/~[70,71] name[71,72] )[72,73] )[73,74] throw[75,80] new[81,84] name[85,90] ([90,91] string[91,100|92,99]="missing" )[100,101] ;[101,102] name[104,107] .[107,108] name[108,112] ([112,113] string[113,122|114,121]="present" )[122,123] ;[123,124] }[125,126] function[127,135] name[136,140] ([140,141] name[141,142] ,[142,143] name[144,145] )[145,146] {[147,148] switch[150,156] ([157,158] name[158,159] )[159,160] {[161,162] case[165,169] num[170,171] :[171,172] if[176,178] ([179,180] name[180,181] )[181,182] {[183,184] name[189,192] .[192,193] name[193,197] ([197,198] string[198,201|199,200]="b" )[201,202] ;[202,203] }[207,208] name[212,215] .[215,216] name[216,220] ([220,221] string[221,226|222,225]="one" )[226,227] ;[227,228] }[230,231] }[232,233] for[234,237] ([238,239] var[239,242] name[243,244] =[245,246] num[247,248] ;[248,249] name[250,251] </>/<=/>=[252,253] num[254,255] ;[255,256] name[257,258] ++/--[258,260] )[260,261] {[262,263] try[265,268] {[269,270] name[273,278] ([278,279] name[279,280] )[280,281] ;[281,282] }[284,285] catch[286,291] ([292,293] name[293,298] )[298,299] {[300,301] name[304,307] .[307,308] name[308,312] ([312,313] name[313,318] .[318,319] name[319,326] )[326,327] ;[327,328] }[330,331] }[332,333] name[334,338] ([338,339] num[339,340] ,[340,341] num[342,343] )[343,344] ;[344,345] name[346,350] ([350,351] num[351,352] ,[352,353] num[354,355] )[355,356] ;[356,357] name[358,362] ([362,363] num[363,364] ,[364,365] num[366,367] )[367,368] ;[368,369] name[370,377] .[377,378] name[378,381] ([381,382] name[382,385] .[385,386] name[386,390] ([390,391] )[391,392] )[392,393] ;[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,126]
    id: Identifier[23,28] name="check"
    params: Identifier[29,30] name="b"
    body: BlockStatement[32,126]
      body[0]: IfStatement[35,102]
        test: UnaryExpression[39,73] prefix operator="!"
          argument: LogicalExpression[41,72] operator="&&"
            left: BinaryExpression[41,66] operator="<"
              left: UnaryExpression[41,60] prefix operator="typeof"
                argument: Identifier[48,60] name="maybeMissing"
              right: Literal[63,66] value="u" raw="\"u\""
            right: UnaryExpression[70,72] prefix operator="!"
              argument: Identifier[71,72] name="b"
        consequent: ThrowStatement[75,102]
          argument: NewExpression[81,101]
            callee: Identifier[85,90] name="Error"
            arguments: Literal[91,100] value="missing" raw="\"missing\""
      body[1]: ExpressionStatement[104,124]
        expression: CallExpression[104,123]
          callee: MemberExpression[104,112]
            object: Identifier[104,107] name="log"
            property: Identifier[108,112] name="push"
          arguments: Literal[113,122] value="present" raw="\"present\""
  body[2]: FunctionDeclaration[127,233]
    id: Identifier[136,140] name="pick"
    params[0]: Identifier[141,142] name="a"
    params[1]: Identifier[144,145] name="b"
    body: BlockStatement[147,233]
      body: SwitchStatement[150,231]
        discriminant: Identifier[158,159] name="a"
        cases: SwitchCase[165,228]
          test: Literal[170,171] value=1 raw="1"
          consequent[0]: IfStatement[176,208]
            test: Identifier[180,181] name="b"
            consequent: BlockStatement[183,208]
              body: ExpressionStatement[189,203]
                expression: CallExpression[189,202]
                  callee: MemberExpression[189,197]
                    object: Identifier[189,192] name="log"
                    property: Identifier[193,197] name="push"
                  arguments: Literal[198,201] value="b" raw="\"b\""
          consequent[1]: ExpressionStatement[212,228]
            expression: CallExpression[212,227]
              callee: MemberExpression[212,220]
                object: Identifier[212,215] name="log"
                property: Identifier[216,220] name="push"
              arguments: Literal[221,226] value="one" raw="\"one\""
  body[3]: ForStatement[234,333]
    init: VariableDeclaration[239,248] kind="var"
      declarations: VariableDeclarator[243,248]
        id: Identifier[243,244] name="i"
        init: Literal[247,248] value=0 raw="0"
    test: BinaryExpression[250,255] operator="<"
      left: Identifier[250,251] name="i"
      right: Literal[254,255] value=2 raw="2"
    update: UpdateExpression[257,260] operator="++"
      argument: Identifier[257,258] name="i"
    body: BlockStatement[262,333]
      body: TryStatement[265,331]
        block: BlockStatement[269,285]
          body: ExpressionStatement[273,282]
            expression: CallExpression[273,281]
              callee: Identifier[273,278] name="check"
              arguments: Identifier[279,280] name="i"
        handler: CatchClause[286,331]
          param: Identifier[293,298] name="error"
          body: BlockStatement[300,331]
            body: ExpressionStatement[304,328]
              expression: CallExpression[304,327]
                callee: MemberExpression[304,312]
                  object: Identifier[304,307] name="log"
                  property: Identifier[308,312] name="push"
                arguments: MemberExpression[313,326]
                  object: Identifier[313,318] name="error"
                  property: Identifier[319,326] name="message"
  body[4]: ExpressionStatement[334,345]
    expression: CallExpression[334,344]
      callee: Identifier[334,338] name="pick"
      arguments[0]: Literal[339,340] value=1 raw="1"
      arguments[1]: Literal[342,343] value=1 raw="1"
  body[5]: ExpressionStatement[346,357]
    expression: CallExpression[346,356]
      callee: Identifier[346,350] name="pick"
      arguments[0]: Literal[351,352] value=1 raw="1"
      arguments[1]: Literal[354,355] value=0 raw="0"
  body[6]: ExpressionStatement[358,369]
    expression: CallExpression[358,368]
      callee: Identifier[358,362] name="pick"
      arguments[0]: Literal[363,364] value=2 raw="2"
      arguments[1]: Literal[366,367] value=1 raw="1"
  body[7]: ExpressionStatement[370,394]
    expression: CallExpression[370,393]
      callee: MemberExpression[370,381]
        object: Identifier[370,377] name="console"
        property: Identifier[378,381] name="log"
      arguments: CallExpression[382,392]
        callee: MemberExpression[382,390]
          object: Identifier[382,385] name="log"
          property: Identifier[386,390] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function check(b) {
  if (!(typeof maybeMissing < "u" && !b)) throw new Error("missing");
  log.push("present");
}
function pick(a, b) {
  switch (a) {
    case 1:
      if (b) {
        log.push("b");
      }
      log.push("one");
  }
}
for (var i = 0; i < 2; i++) {
  try {
    check(i);
  } catch (error) {
    log.push(error.message);
  }
}
pick(1, 1);
pick(1, 0);
pick(2, 1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function check(b){if(!(typeof maybeMissing<"u"&&!b))throw new Error("missing");log.push("present")}function pick(a,b){switch(a){case 1:if(b){log.push("b")}log.push("one")}}for(var i=0;i<2;i++){try{check(i)}catch(error){log.push(error.message)}}pick(1,1);pick(1,0);pick(2,1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function check(b){if("u"<typeof maybeMissing||b)throw Error("missing");log.push("present")}function pick(a,b){if(a===1)b&&log.push("b"),log.push("one")}for(var i=0;i<2;i++)try{check(i)}catch(error){log.push(error.message)}pick(1,1),pick(1,0),pick(2,1),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var log=[];function check(b){if(`u`<typeof maybeMissing||b)throw Error(`missing`);log.push(`present`)}function pick(a,b){if(a===1)b&&log.push(`b`),log.push(`one`)}for(var i=0;i<2;i++)try{check(i)}catch(error){log.push(error.message)}pick(1,1),pick(1,0),pick(2,1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function check(b) {
	if (!(typeof maybeMissing < "u" && !b)) throw new Error("missing");
	log.push("present");
}
function pick(a, b) {
	switch (a) {
		case 1:
			if (b) {
				log.push("b");
			}
			log.push("one");
	}
}
for (var i = 0; i < 2; i++) {
	try {
		check(i);
	} catch (error) {
		log.push(error.message);
	}
}
pick(1, 1);
pick(1, 0);
pick(2, 1);
console.log(log.join());

```
