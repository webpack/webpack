## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] const[21,26] name[27,30] =[31,32] string[33,38|34,37]="log" ;[38,39] if[41,43] ([44,45] name[45,52] [[52,53] name[53,56] ][56,57] )[57,58] name[59,66] .[66,67] name[67,70] ([70,71] string[71,79|72,78]="notify" )[79,80] ;[80,81] }[82,83] function[84,92] name[93,99] ([99,100] )[100,101] {[102,103] const[105,110] name[111,114] =[115,116] string[117,122|118,121]="log" ;[122,123] if[125,127] ([128,129] name[129,136] [[136,137] name[137,140] ][140,141] )[141,142] {[143,144] for[147,150] ([151,152] name[152,155] name[156,157] =[158,159] num[160,161] ;[161,162] name[163,164] </>/<=/>=[165,166] num[167,168] ;[168,169] name[170,171] ++/--[171,173] )[173,174] name[175,182] .[182,183] name[183,186] ([186,187] name[187,188] )[188,189] ;[189,190] }[192,193] }[194,195] function[196,204] name[205,208] ([208,209] name[209,210] )[210,211] {[212,213] if[215,217] ([218,219] name[219,220] )[220,221] {[222,223] for[226,229] ([230,231] name[231,234] name[235,236] =[237,238] num[239,240] ;[240,241] name[242,243] </>/<=/>=[244,245] num[246,247] ;[247,248] name[249,250] ++/--[250,252] )[252,253] name[254,261] .[261,262] name[262,265] ([265,266] string[266,272|267,271]="loop" )[272,273] ;[273,274] }[276,277] else[278,282] {[283,284] name[287,293] ([293,294] )[294,295] ;[295,296] }[298,299] if[301,303] ([304,305] name[305,306] )[306,307] {[308,309] name[312,319] .[319,320] name[320,323] ([323,324] string[324,330|325,329]="skip" )[330,331] ;[331,332] }[334,335] else[336,340] {[341,342] name[345,351] ([351,352] )[352,353] ;[353,354] }[356,357] }[358,359] name[360,363] ([363,364] true[364,368] )[368,369] ;[369,370] name[371,374] ([374,375] false[375,380] )[380,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,15] name="notify"
    body: BlockStatement[18,83]
      body[0]: VariableDeclaration[21,39] kind="const"
        declarations: VariableDeclarator[27,38]
          id: Identifier[27,30] name="key"
          init: Literal[33,38] value="log" raw="\"log\""
      body[1]: IfStatement[41,81]
        test: MemberExpression[45,57] computed
          object: Identifier[45,52] name="console"
          property: Identifier[53,56] name="key"
        consequent: ExpressionStatement[59,81]
          expression: CallExpression[59,80]
            callee: MemberExpression[59,70]
              object: Identifier[59,66] name="console"
              property: Identifier[67,70] name="log"
            arguments: Literal[71,79] value="notify" raw="\"notify\""
  body[1]: FunctionDeclaration[84,195]
    id: Identifier[93,99] name="update"
    body: BlockStatement[102,195]
      body[0]: VariableDeclaration[105,123] kind="const"
        declarations: VariableDeclarator[111,122]
          id: Identifier[111,114] name="key"
          init: Literal[117,122] value="log" raw="\"log\""
      body[1]: IfStatement[125,193]
        test: MemberExpression[129,141] computed
          object: Identifier[129,136] name="console"
          property: Identifier[137,140] name="key"
        consequent: BlockStatement[143,193]
          body: ForStatement[147,190]
            init: VariableDeclaration[152,161] kind="let"
              declarations: VariableDeclarator[156,161]
                id: Identifier[156,157] name="i"
                init: Literal[160,161] value=0 raw="0"
            test: BinaryExpression[163,168] operator="<"
              left: Identifier[163,164] name="i"
              right: Literal[167,168] value=2 raw="2"
            update: UpdateExpression[170,173] operator="++"
              argument: Identifier[170,171] name="i"
            body: ExpressionStatement[175,190]
              expression: CallExpression[175,189]
                callee: MemberExpression[175,186]
                  object: Identifier[175,182] name="console"
                  property: Identifier[183,186] name="log"
                arguments: Identifier[187,188] name="i"
  body[2]: FunctionDeclaration[196,359]
    id: Identifier[205,208] name="run"
    params: Identifier[209,210] name="a"
    body: BlockStatement[212,359]
      body[0]: IfStatement[215,299]
        test: Identifier[219,220] name="a"
        consequent: BlockStatement[222,277]
          body: ForStatement[226,274]
            init: VariableDeclaration[231,240] kind="let"
              declarations: VariableDeclarator[235,240]
                id: Identifier[235,236] name="i"
                init: Literal[239,240] value=0 raw="0"
            test: BinaryExpression[242,247] operator="<"
              left: Identifier[242,243] name="i"
              right: Literal[246,247] value=2 raw="2"
            update: UpdateExpression[249,252] operator="++"
              argument: Identifier[249,250] name="i"
            body: ExpressionStatement[254,274]
              expression: CallExpression[254,273]
                callee: MemberExpression[254,265]
                  object: Identifier[254,261] name="console"
                  property: Identifier[262,265] name="log"
                arguments: Literal[266,272] value="loop" raw="\"loop\""
        alternate: BlockStatement[283,299]
          body: ExpressionStatement[287,296]
            expression: CallExpression[287,295]
              callee: Identifier[287,293] name="notify"
      body[1]: IfStatement[301,357]
        test: Identifier[305,306] name="a"
        consequent: BlockStatement[308,335]
          body: ExpressionStatement[312,332]
            expression: CallExpression[312,331]
              callee: MemberExpression[312,323]
                object: Identifier[312,319] name="console"
                property: Identifier[320,323] name="log"
              arguments: Literal[324,330] value="skip" raw="\"skip\""
        alternate: BlockStatement[341,357]
          body: ExpressionStatement[345,354]
            expression: CallExpression[345,353]
              callee: Identifier[345,351] name="update"
  body[3]: ExpressionStatement[360,370]
    expression: CallExpression[360,369]
      callee: Identifier[360,363] name="run"
      arguments: Literal[364,368] value=true raw="true"
  body[4]: ExpressionStatement[371,382]
    expression: CallExpression[371,381]
      callee: Identifier[371,374] name="run"
      arguments: Literal[375,380] value=false raw="false"
```

## prints {"mode":"beautify"}: code

```
function notify() {
  const key = "log";
  if (console[key]) console.log("notify");
}
function update() {
  const key = "log";
  if (console[key]) {
    for (let i = 0; i < 2; i++) console.log(i);
  }
}
function run(a) {
  if (a) {
    for (let i = 0; i < 2; i++) console.log("loop");
  } else {
    notify();
  }
  if (a) {
    console.log("skip");
  } else {
    update();
  }
}
run(true);
run(false);
```

## prints {"mode":"minify"}: code

```
function notify(){const key="log";if(console[key])console.log("notify")}function update(){const key="log";if(console[key]){for(let i=0;i<2;i++)console.log(i)}}function run(a){if(a){for(let i=0;i<2;i++)console.log("loop")}else{notify()}if(a){console.log("skip")}else{update()}}run(true);run(false);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
function run(a){if(a)for(let i=0;i<2;i++)console.log("loop");else console.log&&console.log("notify");if(a)console.log("skip");else if(console.log)for(let i=0;i<2;i++)console.log(i)}run(!0),run(!1);
```

## prints {"mode":"copy"}: code

```
function notify() {
	const key = "log";
	if (console[key]) console.log("notify");
}
function update() {
	const key = "log";
	if (console[key]) {
		for (let i = 0; i < 2; i++) console.log(i);
	}
}
function run(a) {
	if (a) {
		for (let i = 0; i < 2; i++) console.log("loop");
	} else {
		notify();
	}
	if (a) {
		console.log("skip");
	} else {
		update();
	}
}
run(true);
run(false);

```
