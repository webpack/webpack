## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,26] ([26,27] name[27,31] )[31,32] {[33,34] name[36,39] .[39,40] name[40,44] ([44,45] string[45,52|46,51]="start" )[52,53] ;[53,54] if[56,58] ([59,60] num[60,61] )[61,62] switch[65,71] ([72,73] num[73,74] )[74,75] {[76,77] case[81,85] num[86,87] :[87,88] name[93,96] .[96,97] name[97,101] ([101,102] string[102,107|103,106]="one" )[107,108] ;[108,109] }[112,113] name[115,118] .[118,119] name[119,123] ([123,124] string[124,132|125,131]="middle" )[132,133] ;[133,134] switch[136,142] ([143,144] num[144,145] )[145,146] {[147,148] case[151,155] num[156,157] :[157,158] name[162,165] .[165,166] name[166,170] ([170,171] string[171,180|172,179]="skipped" )[180,181] ;[181,182] break[186,191] ;[191,192] case[195,199] num[200,201] :[201,202] name[206,209] .[209,210] name[210,214] ([214,215] string[215,220|216,219]="two" )[220,221] ;[221,222] name[226,229] .[229,230] name[230,234] ([234,235] string[235,242|236,241]="three" )[242,243] ;[243,244] }[246,247] name[249,252] .[252,253] name[253,257] ([257,258] string[258,263|259,262]="end" ,[263,264] name[265,269] )[269,270] ;[270,271] }[272,273] name[274,277] ([277,278] num[278,279] )[279,280] ;[280,281] name[282,285] ([285,286] num[286,287] )[287,288] ;[288,289] name[290,297] .[297,298] name[298,301] ([301,302] name[302,305] .[305,306] name[306,310] ([310,311] )[311,312] )[312,313] ;[313,314] end=315
```

## parses: tree

```
Program[0,315] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,273]
    id: Identifier[23,26] name="run"
    params: Identifier[27,31] name="flag"
    body: BlockStatement[33,273]
      body[0]: ExpressionStatement[36,54]
        expression: CallExpression[36,53]
          callee: MemberExpression[36,44]
            object: Identifier[36,39] name="log"
            property: Identifier[40,44] name="push"
          arguments: Literal[45,52] value="start" raw="\"start\""
      body[1]: IfStatement[56,113]
        test: Literal[60,61] value=1 raw="1"
        consequent: SwitchStatement[65,113]
          discriminant: Literal[73,74] value=1 raw="1"
          cases: SwitchCase[81,109]
            test: Literal[86,87] value=1 raw="1"
            consequent: ExpressionStatement[93,109]
              expression: CallExpression[93,108]
                callee: MemberExpression[93,101]
                  object: Identifier[93,96] name="log"
                  property: Identifier[97,101] name="push"
                arguments: Literal[102,107] value="one" raw="\"one\""
      body[2]: ExpressionStatement[115,134]
        expression: CallExpression[115,133]
          callee: MemberExpression[115,123]
            object: Identifier[115,118] name="log"
            property: Identifier[119,123] name="push"
          arguments: Literal[124,132] value="middle" raw="\"middle\""
      body[3]: SwitchStatement[136,247]
        discriminant: Literal[144,145] value=2 raw="2"
        cases[0]: SwitchCase[151,192]
          test: Literal[156,157] value=1 raw="1"
          consequent[0]: ExpressionStatement[162,182]
            expression: CallExpression[162,181]
              callee: MemberExpression[162,170]
                object: Identifier[162,165] name="log"
                property: Identifier[166,170] name="push"
              arguments: Literal[171,180] value="skipped" raw="\"skipped\""
          consequent[1]: BreakStatement[186,192]
        cases[1]: SwitchCase[195,244]
          test: Literal[200,201] value=2 raw="2"
          consequent[0]: ExpressionStatement[206,222]
            expression: CallExpression[206,221]
              callee: MemberExpression[206,214]
                object: Identifier[206,209] name="log"
                property: Identifier[210,214] name="push"
              arguments: Literal[215,220] value="two" raw="\"two\""
          consequent[1]: ExpressionStatement[226,244]
            expression: CallExpression[226,243]
              callee: MemberExpression[226,234]
                object: Identifier[226,229] name="log"
                property: Identifier[230,234] name="push"
              arguments: Literal[235,242] value="three" raw="\"three\""
      body[4]: ExpressionStatement[249,271]
        expression: CallExpression[249,270]
          callee: MemberExpression[249,257]
            object: Identifier[249,252] name="log"
            property: Identifier[253,257] name="push"
          arguments[0]: Literal[258,263] value="end" raw="\"end\""
          arguments[1]: Identifier[265,269] name="flag"
  body[2]: ExpressionStatement[274,281]
    expression: CallExpression[274,280]
      callee: Identifier[274,277] name="run"
      arguments: Literal[278,279] value=1 raw="1"
  body[3]: ExpressionStatement[282,289]
    expression: CallExpression[282,288]
      callee: Identifier[282,285] name="run"
      arguments: Literal[286,287] value=0 raw="0"
  body[4]: ExpressionStatement[290,314]
    expression: CallExpression[290,313]
      callee: MemberExpression[290,301]
        object: Identifier[290,297] name="console"
        property: Identifier[298,301] name="log"
      arguments: CallExpression[302,312]
        callee: MemberExpression[302,310]
          object: Identifier[302,305] name="log"
          property: Identifier[306,310] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function run(flag) {
  log.push("start");
  if (1) switch (1) {
    case 1:
      log.push("one");
  }
  log.push("middle");
  switch (2) {
    case 1:
      log.push("skipped");
      break;
    case 2:
      log.push("two");
      log.push("three");
  }
  log.push("end", flag);
}
run(1);
run(0);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function run(flag){log.push("start");if(1)switch(1){case 1:log.push("one")}log.push("middle");switch(2){case 1:log.push("skipped");break;case 2:log.push("two");log.push("three")}log.push("end",flag)}run(1);run(0);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function run(flag){log.push("start"),log.push("one"),log.push("middle"),log.push("two"),log.push("three"),log.push("end",flag)}run(1),run(0),console.log(log.join());
```

## prints {"mode":"minify","compress":{"passes":1},"mangle":{}}: code

```
var log=[];function run(o){log.push("start"),log.push("one"),log.push("middle"),log.push("two"),log.push("three"),log.push("end",o)}run(1),run(0),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function run(flag) {
	log.push("start");
	if (1)
		switch (1) {
			case 1:
				log.push("one");
		}
	log.push("middle");
	switch (2) {
		case 1:
			log.push("skipped");
			break;
		case 2:
			log.push("two");
			log.push("three");
	}
	log.push("end", flag);
}
run(1);
run(0);
console.log(log.join());

```
