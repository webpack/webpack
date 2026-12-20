## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] [[20,21] ][21,22] ;[22,23] name[24,34] .[34,35] name[35,39] =[40,41] true[42,46] ;[46,47] name[48,58] .[58,59] name[59,65] .[65,66] name[66,70] ([70,71] string[71,79|72,78]="before" )[79,80] ;[80,81] const[82,87] name[88,95] =[96,97] ([98,99] name[101,111] .[111,112] name[112,116] ?[119,120] {[121,122] name[127,131] :[131,132] string[133,143|134,142]="selected" ,[143,144] name[149,152] ([152,153] )[153,154] {[155,156] name[162,172] .[172,173] name[173,179] .[179,180] name[180,184] ([184,185] this[185,189] .[189,190] name[190,194] )[194,195] ;[195,196] }[201,202] }[206,207] :[210,211] null[212,216] )[217,218] ?.[218,220] name[220,223] ([223,224] )[224,225] ;[225,226] name[227,234] .[234,235] name[235,238] ([238,239] name[239,249] .[249,250] name[250,256] .[256,257] name[257,261] ([261,262] string[262,265|263,264]="|" )[265,266] )[266,267] ;[267,268] end=269
```

## parses: tree

```
Program[0,269] sourceType="module"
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
  body[3]: VariableDeclaration[82,226] kind="const"
    declarations: VariableDeclarator[88,225]
      id: Identifier[88,95] name="ignored"
      init: ChainExpression[98,225]
        expression: CallExpression[98,225]
          callee: MemberExpression[98,223] optional
            object: ConditionalExpression[101,216]
              test: MemberExpression[101,116]
                object: Identifier[101,111] name="globalThis"
                property: Identifier[112,116] name="pick"
              consequent: ObjectExpression[121,207]
                properties[0]: Property[127,143] kind="init"
                  key: Identifier[127,131] name="flag"
                  value: Literal[133,143] value="selected" raw="\"selected\""
                properties[1]: Property[149,202] method kind="init"
                  key: Identifier[149,152] name="run"
                  value: FunctionExpression[152,202]
                    body: BlockStatement[155,202]
                      body: ExpressionStatement[162,196]
                        expression: CallExpression[162,195]
                          callee: MemberExpression[162,184]
                            object: MemberExpression[162,179]
                              object: Identifier[162,172] name="globalThis"
                              property: Identifier[173,179] name="events"
                            property: Identifier[180,184] name="push"
                          arguments: MemberExpression[185,194]
                            object: ThisExpression[185,189]
                            property: Identifier[190,194] name="flag"
              alternate: Literal[212,216] raw="null"
            property: Identifier[220,223] name="run"
  body[4]: ExpressionStatement[227,268]
    expression: CallExpression[227,267]
      callee: MemberExpression[227,238]
        object: Identifier[227,234] name="console"
        property: Identifier[235,238] name="log"
      arguments: CallExpression[239,266]
        callee: MemberExpression[239,261]
          object: MemberExpression[239,256]
            object: Identifier[239,249] name="globalThis"
            property: Identifier[250,256] name="events"
          property: Identifier[257,261] name="join"
        arguments: Literal[262,265] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored =
  (
    globalThis.pick ? {
      flag: "selected",
      run() {
        globalThis.events.push(this.flag);
      },
    } : null
  )?.run();
console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify"}: code

```
globalThis.events=[];globalThis.pick=true;globalThis.events.push("before");const ignored=(globalThis.pick?{flag:"selected",run(){globalThis.events.push(this.flag)}}:null)?.run();console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false,"ecma":2020}: code

```
globalThis.events=[],globalThis.pick=!0,globalThis.events.push(`before`),(globalThis.pick?{flag:`selected`,run(){globalThis.events.push(this.flag)}}:null)?.run(),console.log(globalThis.events.join(`|`));
```

## prints {"mode":"copy"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? {
				flag: "selected",
				run() {
					globalThis.events.push(this.flag);
				}
			}
		: null
)?.run();
console.log(globalThis.events.join("|"));

```
