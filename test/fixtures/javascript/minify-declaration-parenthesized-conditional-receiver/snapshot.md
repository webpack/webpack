## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] [[20,21] ][21,22] ;[22,23] name[24,34] .[34,35] name[35,39] =[40,41] true[42,46] ;[46,47] name[48,58] .[58,59] name[59,65] .[65,66] name[66,70] ([70,71] string[71,79|72,78]="before" )[79,80] ;[80,81] const[82,87] name[88,95] =[96,97] ([98,99] name[101,111] .[111,112] name[112,116] ?[119,120] {[121,122] name[127,132] :[132,133] num[134,135] ,[135,136] name[141,144] ([144,145] )[145,146] {[147,148] name[154,164] .[164,165] name[165,171] .[171,172] name[172,176] ([176,177] this[177,181] .[181,182] name[182,187] )[187,188] ;[188,189] }[194,195] }[199,200] :[203,204] {[205,206] name[211,216] :[216,217] num[218,219] ,[219,220] name[225,228] ([228,229] )[229,230] {[231,232] name[238,248] .[248,249] name[249,255] .[255,256] name[256,260] ([260,261] this[261,265] .[265,266] name[266,271] )[271,272] ;[272,273] }[278,279] }[283,284] )[285,286] .[286,287] name[287,290] ([290,291] )[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[306,316] .[316,317] name[317,323] .[323,324] name[324,328] ([328,329] string[329,332|330,331]="|" )[332,333] )[333,334] ;[334,335] end=336
```

## parses: tree

```
Program[0,336] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,17]
        object: Identifier[0,10] name="globalThis"
        property: Identifier[11,17] name="events"
      right: ArrayExpression[20,22]
  body[1]: ExpressionStatement[24,47]
    expression: AssignmentExpression[24,46] operator="="
      left: MemberExpression[24,39]
        object: Identifier[24,34] name="globalThis"
        property: Identifier[35,39] name="pick"
      right: Literal[42,46] value=true raw="true"
  body[2]: ExpressionStatement[48,81]
    expression: CallExpression[48,80]
      callee: MemberExpression[48,70]
        object: MemberExpression[48,65]
          object: Identifier[48,58] name="globalThis"
          property: Identifier[59,65] name="events"
        property: Identifier[66,70] name="push"
      arguments: Literal[71,79] value="before" raw="\"before\""
  body[3]: VariableDeclaration[82,293] kind="const"
    declarations: VariableDeclarator[88,292]
      id: Identifier[88,95] name="ignored"
      init: CallExpression[98,292]
        callee: MemberExpression[98,290]
          object: ConditionalExpression[101,284]
            test: MemberExpression[101,116]
              object: Identifier[101,111] name="globalThis"
              property: Identifier[112,116] name="pick"
            consequent: ObjectExpression[121,200]
              properties[0]: Property[127,135] kind="init"
                key: Identifier[127,132] name="score"
                value: Literal[134,135] value=1 raw="1"
              properties[1]: Property[141,195] method kind="init"
                key: Identifier[141,144] name="run"
                value: FunctionExpression[144,195]
                  body: BlockStatement[147,195]
                    body: ExpressionStatement[154,189]
                      expression: CallExpression[154,188]
                        callee: MemberExpression[154,176]
                          object: MemberExpression[154,171]
                            object: Identifier[154,164] name="globalThis"
                            property: Identifier[165,171] name="events"
                          property: Identifier[172,176] name="push"
                        arguments: MemberExpression[177,187]
                          object: ThisExpression[177,181]
                          property: Identifier[182,187] name="score"
            alternate: ObjectExpression[205,284]
              properties[0]: Property[211,219] kind="init"
                key: Identifier[211,216] name="score"
                value: Literal[218,219] value=2 raw="2"
              properties[1]: Property[225,279] method kind="init"
                key: Identifier[225,228] name="run"
                value: FunctionExpression[228,279]
                  body: BlockStatement[231,279]
                    body: ExpressionStatement[238,273]
                      expression: CallExpression[238,272]
                        callee: MemberExpression[238,260]
                          object: MemberExpression[238,255]
                            object: Identifier[238,248] name="globalThis"
                            property: Identifier[249,255] name="events"
                          property: Identifier[256,260] name="push"
                        arguments: MemberExpression[261,271]
                          object: ThisExpression[261,265]
                          property: Identifier[266,271] name="score"
          property: Identifier[287,290] name="run"
  body[4]: ExpressionStatement[294,335]
    expression: CallExpression[294,334]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments: CallExpression[306,333]
        callee: MemberExpression[306,328]
          object: MemberExpression[306,323]
            object: Identifier[306,316] name="globalThis"
            property: Identifier[317,323] name="events"
          property: Identifier[324,328] name="join"
        arguments: Literal[329,332] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored =
  (
    globalThis.pick ? {
      score: 1,
      run() {
        globalThis.events.push(this.score);
      },
    } : {
      score: 2,
      run() {
        globalThis.events.push(this.score);
      },
    }
  ).run();
console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify"}: code

```
globalThis.events=[];globalThis.pick=true;globalThis.events.push("before");const ignored=(globalThis.pick?{score:1,run(){globalThis.events.push(this.score)}}:{score:2,run(){globalThis.events.push(this.score)}}).run();console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false,"ecma":2020}: code

```
globalThis.events=[],globalThis.pick=!0,globalThis.events.push(`before`),(globalThis.pick?{score:1,run(){globalThis.events.push(this.score)}}:{score:2,run(){globalThis.events.push(this.score)}}).run(),console.log(globalThis.events.join(`|`));
```

## prints {"mode":"copy"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? {
				score: 1,
				run() {
					globalThis.events.push(this.score);
				}
			}
		: {
				score: 2,
				run() {
					globalThis.events.push(this.score);
				}
			}
).run();
console.log(globalThis.events.join("|"));

```
