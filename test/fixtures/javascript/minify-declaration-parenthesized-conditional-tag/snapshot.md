## tokenizes: tokens

```
name[0,10] .[10,11] name[11,17] =[18,19] [[20,21] ][21,22] ;[22,23] name[24,34] .[34,35] name[35,39] =[40,41] true[42,46] ;[46,47] name[48,58] .[58,59] name[59,65] .[65,66] name[66,70] ([70,71] string[71,79|72,78]="before" )[79,80] ;[80,81] const[82,87] name[88,95] =[96,97] ([98,99] name[101,111] .[111,112] name[112,116] ?[119,120] function[121,129] ([130,131] )[131,132] {[133,134] name[139,149] .[149,150] name[150,156] .[156,157] name[157,161] ([161,162] string[162,168|163,167]="left" ,[168,169] name[170,179] [[179,180] num[180,181] ][181,182] .[182,183] name[183,186] [[186,187] num[187,188] ][188,189] )[189,190] ;[190,191] }[195,196] :[199,200] function[201,209] ([210,211] )[211,212] {[213,214] name[219,229] .[229,230] name[230,236] .[236,237] name[237,241] ([241,242] string[242,249|243,248]="right" ,[249,250] name[251,260] [[260,261] num[261,262] ][262,263] .[263,264] name[264,267] [[267,268] num[268,269] ][269,270] )[270,271] ;[271,272] }[276,277] )[278,279] `[279,280] template[280,283] `[283,284] ;[284,285] name[286,293] .[293,294] name[294,297] ([297,298] name[298,308] .[308,309] name[309,315] .[315,316] name[316,320] ([320,321] string[321,324|322,323]="|" )[324,325] )[325,326] ;[326,327] end=328
```

## parses: tree

```
Program[0,328] sourceType="module"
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
  body[3]: VariableDeclaration[82,285] kind="const"
    declarations: VariableDeclarator[88,284]
      id: Identifier[88,95] name="ignored"
      init: TaggedTemplateExpression[98,284]
        tag: ConditionalExpression[101,277]
          test: MemberExpression[101,116]
            object: Identifier[101,111] name="globalThis"
            property: Identifier[112,116] name="pick"
          consequent: FunctionExpression[121,196]
            body: BlockStatement[133,196]
              body: ExpressionStatement[139,191]
                expression: CallExpression[139,190]
                  callee: MemberExpression[139,161]
                    object: MemberExpression[139,156]
                      object: Identifier[139,149] name="globalThis"
                      property: Identifier[150,156] name="events"
                    property: Identifier[157,161] name="push"
                  arguments[0]: Literal[162,168] value="left" raw="\"left\""
                  arguments[1]: MemberExpression[170,189] computed
                    object: MemberExpression[170,186]
                      object: MemberExpression[170,182] computed
                        object: Identifier[170,179] name="arguments"
                        property: Literal[180,181] value=0 raw="0"
                      property: Identifier[183,186] name="raw"
                    property: Literal[187,188] value=0 raw="0"
          alternate: FunctionExpression[201,277]
            body: BlockStatement[213,277]
              body: ExpressionStatement[219,272]
                expression: CallExpression[219,271]
                  callee: MemberExpression[219,241]
                    object: MemberExpression[219,236]
                      object: Identifier[219,229] name="globalThis"
                      property: Identifier[230,236] name="events"
                    property: Identifier[237,241] name="push"
                  arguments[0]: Literal[242,249] value="right" raw="\"right\""
                  arguments[1]: MemberExpression[251,270] computed
                    object: MemberExpression[251,267]
                      object: MemberExpression[251,263] computed
                        object: Identifier[251,260] name="arguments"
                        property: Literal[261,262] value=0 raw="0"
                      property: Identifier[264,267] name="raw"
                    property: Literal[268,269] value=0 raw="0"
        quasi: TemplateLiteral[279,284]
          quasis: TemplateElement[280,283] value={"raw":"raw","cooked":"raw"} tail
  body[4]: ExpressionStatement[286,327]
    expression: CallExpression[286,326]
      callee: MemberExpression[286,297]
        object: Identifier[286,293] name="console"
        property: Identifier[294,297] name="log"
      arguments: CallExpression[298,325]
        callee: MemberExpression[298,320]
          object: MemberExpression[298,315]
            object: Identifier[298,308] name="globalThis"
            property: Identifier[309,315] name="events"
          property: Identifier[316,320] name="join"
        arguments: Literal[321,324] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored =
  (
    globalThis.pick ? function () {
      globalThis.events.push("left", arguments[0].raw[0]);
    } : function () {
      globalThis.events.push("right", arguments[0].raw[0]);
    }
  )`raw`;
console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify"}: code

```
globalThis.events=[];globalThis.pick=true;globalThis.events.push("before");const ignored=(globalThis.pick?function(){globalThis.events.push("left",arguments[0].raw[0])}:function(){globalThis.events.push("right",arguments[0].raw[0])})`raw`;console.log(globalThis.events.join("|"));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false,"ecma":2020}: code

```
globalThis.events=[],globalThis.pick=!0,globalThis.events.push(`before`),(globalThis.pick?function(){globalThis.events.push(`left`,arguments[0].raw[0])}:function(){globalThis.events.push(`right`,arguments[0].raw[0])})`raw`,console.log(globalThis.events.join(`|`));
```

## prints {"mode":"copy"}: code

```
globalThis.events = [];
globalThis.pick = true;
globalThis.events.push("before");
const ignored = (
	globalThis.pick
		? function () {
				globalThis.events.push("left", arguments[0].raw[0]);
			}
		: function () {
				globalThis.events.push("right", arguments[0].raw[0]);
			}
)`raw`;
console.log(globalThis.events.join("|"));

```
