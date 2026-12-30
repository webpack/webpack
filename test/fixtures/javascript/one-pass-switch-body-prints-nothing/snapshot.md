## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] var[14,17] name[18,23] =[24,25] num[26,27] ;[27,28] function[29,37] name[38,44] ([44,45] )[45,46] {[47,48] name[50,53] .[53,54] name[54,58] ([58,59] string[59,67|60,66]="effect" )[67,68] ;[68,69] }[70,71] function[72,80] name[81,87] ([87,88] name[88,89] )[89,90] {[91,92] if[94,96] ([97,98] name[98,99] )[99,100] name[101,107] ([107,108] )[108,109] ;[109,110] else[112,116] name[119,120] :[120,121] switch[122,128] ([129,130] num[130,131] )[131,132] {[133,134] case[138,142] num[143,144] :[144,145] name[150,156] ([156,157] )[157,158] ;[158,159] }[162,163] name[165,168] .[168,169] name[169,173] ([173,174] string[174,182|175,181]="chosen" )[182,183] ;[183,184] }[185,186] function[187,195] name[196,202] ([202,203] )[203,204] {[205,206] for[208,211] ([212,213] ;[213,214] name[215,220] </>/<=/>=[221,222] num[223,224] ;[224,225] name[226,231] ++/--[231,233] )[233,234] name[237,238] :[238,239] switch[240,246] ([247,248] num[248,249] )[249,250] {[251,252] case[256,260] num[261,262] :[262,263] name[268,274] ([274,275] )[275,276] ;[276,277] }[280,281] while[283,288] ([289,290] name[290,295] ++/--[295,297] </>/<=/>=[298,299] num[300,301] )[301,302] switch[305,311] ([312,313] num[313,314] )[314,315] {[316,317] case[321,325] num[326,327] :[327,328] name[333,339] ([339,340] )[340,341] ;[341,342] }[345,346] name[348,351] .[351,352] name[352,356] ([356,357] name[357,362] )[362,363] ;[363,364] }[365,366] name[367,373] ([373,374] num[374,375] )[375,376] ;[376,377] name[378,384] ([384,385] num[385,386] )[386,387] ;[387,388] name[389,395] ([395,396] )[396,397] ;[397,398] name[399,406] .[406,407] name[407,410] ([410,411] name[411,414] .[414,415] name[415,419] ([419,420] )[420,421] )[421,422] ;[422,423] end=424
```

## parses: tree

```
Program[0,424] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,28] kind="var"
    declarations: VariableDeclarator[18,27]
      id: Identifier[18,23] name="count"
      init: Literal[26,27] value=0 raw="0"
  body[2]: FunctionDeclaration[29,71]
    id: Identifier[38,44] name="effect"
    body: BlockStatement[47,71]
      body: ExpressionStatement[50,69]
        expression: CallExpression[50,68]
          callee: MemberExpression[50,58]
            object: Identifier[50,53] name="log"
            property: Identifier[54,58] name="push"
          arguments: Literal[59,67] value="effect" raw="\"effect\""
  body[3]: FunctionDeclaration[72,186]
    id: Identifier[81,87] name="chosen"
    params: Identifier[88,89] name="x"
    body: BlockStatement[91,186]
      body[0]: IfStatement[94,163]
        test: Identifier[98,99] name="x"
        consequent: ExpressionStatement[101,110]
          expression: CallExpression[101,109]
            callee: Identifier[101,107] name="effect"
        alternate: LabeledStatement[119,163]
          label: Identifier[119,120] name="B"
          body: SwitchStatement[122,163]
            discriminant: Literal[130,131] value=1 raw="1"
            cases: SwitchCase[138,159]
              test: Literal[143,144] value=2 raw="2"
              consequent: ExpressionStatement[150,159]
                expression: CallExpression[150,158]
                  callee: Identifier[150,156] name="effect"
      body[1]: ExpressionStatement[165,184]
        expression: CallExpression[165,183]
          callee: MemberExpression[165,173]
            object: Identifier[165,168] name="log"
            property: Identifier[169,173] name="push"
          arguments: Literal[174,182] value="chosen" raw="\"chosen\""
  body[4]: FunctionDeclaration[187,366]
    id: Identifier[196,202] name="looped"
    body: BlockStatement[205,366]
      body[0]: ForStatement[208,281]
        test: BinaryExpression[215,224] operator="<"
          left: Identifier[215,220] name="count"
          right: Literal[223,224] value=2 raw="2"
        update: UpdateExpression[226,233] operator="++"
          argument: Identifier[226,231] name="count"
        body: LabeledStatement[237,281]
          label: Identifier[237,238] name="C"
          body: SwitchStatement[240,281]
            discriminant: Literal[248,249] value=1 raw="1"
            cases: SwitchCase[256,277]
              test: Literal[261,262] value=2 raw="2"
              consequent: ExpressionStatement[268,277]
                expression: CallExpression[268,276]
                  callee: Identifier[268,274] name="effect"
      body[1]: WhileStatement[283,346]
        test: BinaryExpression[290,301] operator="<"
          left: UpdateExpression[290,297] operator="++"
            argument: Identifier[290,295] name="count"
          right: Literal[300,301] value=4 raw="4"
        body: SwitchStatement[305,346]
          discriminant: Literal[313,314] value=1 raw="1"
          cases: SwitchCase[321,342]
            test: Literal[326,327] value=2 raw="2"
            consequent: ExpressionStatement[333,342]
              expression: CallExpression[333,341]
                callee: Identifier[333,339] name="effect"
      body[2]: ExpressionStatement[348,364]
        expression: CallExpression[348,363]
          callee: MemberExpression[348,356]
            object: Identifier[348,351] name="log"
            property: Identifier[352,356] name="push"
          arguments: Identifier[357,362] name="count"
  body[5]: ExpressionStatement[367,377]
    expression: CallExpression[367,376]
      callee: Identifier[367,373] name="chosen"
      arguments: Literal[374,375] value=0 raw="0"
  body[6]: ExpressionStatement[378,388]
    expression: CallExpression[378,387]
      callee: Identifier[378,384] name="chosen"
      arguments: Literal[385,386] value=1 raw="1"
  body[7]: ExpressionStatement[389,398]
    expression: CallExpression[389,397]
      callee: Identifier[389,395] name="looped"
  body[8]: ExpressionStatement[399,423]
    expression: CallExpression[399,422]
      callee: MemberExpression[399,410]
        object: Identifier[399,406] name="console"
        property: Identifier[407,410] name="log"
      arguments: CallExpression[411,421]
        callee: MemberExpression[411,419]
          object: Identifier[411,414] name="log"
          property: Identifier[415,419] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
var count = 0;
function effect() {
  log.push("effect");
}
function chosen(x) {
  if (x) effect(); else B: switch (1) {
    case 2:
      effect();
  }
  log.push("chosen");
}
function looped() {
  for (;count < 2; count++) C: switch (1) {
    case 2:
      effect();
  }
  while (count++ < 4) switch (1) {
    case 2:
      effect();
  }
  log.push(count);
}
chosen(0);
chosen(1);
looped();
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];var count=0;function effect(){log.push("effect")}function chosen(x){if(x)effect();else B:switch(1){case 2:effect()}log.push("chosen")}function looped(){for(;count<2;count++)C:switch(1){case 2:effect()}while(count++<4)switch(1){case 2:effect()}log.push(count)}chosen(0);chosen(1);looped();console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[],count=0;function effect(){log.push("effect")}function chosen(x){x&&effect(),log.push("chosen")}function looped(){for(;count<2;count++);for(;count++<4;);log.push(count)}chosen(0),chosen(1),looped(),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[],count=0;function effect(){log.push("effect")}function chosen(o){o&&effect(),log.push("chosen")}function looped(){for(;count<2;count++);for(;count++<4;);log.push(count)}chosen(0),chosen(1),looped(),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
var count = 0;
function effect() {
	log.push("effect");
}
function chosen(x) {
	if (x) effect();
	else
		B: switch (1) {
			case 2:
				effect();
		}
	log.push("chosen");
}
function looped() {
	for (; count < 2; count++)
		C: switch (1) {
			case 2:
				effect();
		}
	while (count++ < 4)
		switch (1) {
			case 2:
				effect();
		}
	log.push(count);
}
chosen(0);
chosen(1);
looped();
console.log(log.join());

```
