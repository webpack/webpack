## tokenizes: tokens

```
comment[0,75|2,75|0,2]// comment[76,135|78,135|76,78]// var[136,139] name[140,143] =[144,145] [[146,147] ][147,148] ;[148,149] function[150,158] name[159,163] ([163,164] name[164,170] )[170,171] {[172,173] name[175,181] ?.[181,183] name[183,188] ;[188,189] name[191,197] ?.[197,199] [[199,200] string[200,208|201,207]="second" ][208,209] ;[209,210] name[212,218] ?.[218,220] name[220,225] .[225,226] name[226,232] ;[232,233] return[235,241] num[242,243] ;[243,244] }[245,246] name[247,251] ([251,252] {[252,253] name[255,258] name[259,264] ([264,265] )[265,266] {[267,268] name[271,274] .[274,275] name[275,279] ([279,280] string[280,287|281,286]="first" )[287,288] ;[288,289] return[292,298] string[299,301|300,300]="" ;[301,302] }[304,305] ,[305,306] name[308,311] name[312,318] ([318,319] )[319,320] {[321,322] name[325,328] .[328,329] name[329,333] ([333,334] string[334,342|335,341]="second" )[342,343] ;[343,344] }[346,347] }[348,349] )[349,350] ;[350,351] name[352,356] ([356,357] null[357,361] )[361,362] ;[362,363] name[364,371] .[371,372] name[372,375] ([375,376] name[376,379] .[379,380] name[380,384] ([384,385] )[385,386] )[386,387] ;[387,388] end=389
```

## parses: tree

```
Program[0,389] sourceType="module"
  body[0]: VariableDeclaration[136,149] kind="var"
    declarations: VariableDeclarator[140,148]
      id: Identifier[140,143] name="log"
      init: ArrayExpression[146,148]
  body[1]: FunctionDeclaration[150,246]
    id: Identifier[159,163] name="read"
    params: Identifier[164,170] name="object"
    body: BlockStatement[172,246]
      body[0]: ExpressionStatement[175,189]
        expression: ChainExpression[175,188]
          expression: MemberExpression[175,188] optional
            object: Identifier[175,181] name="object"
            property: Identifier[183,188] name="first"
      body[1]: ExpressionStatement[191,210]
        expression: ChainExpression[191,209]
          expression: MemberExpression[191,209] computed optional
            object: Identifier[191,197] name="object"
            property: Literal[200,208] value="second" raw="\"second\""
      body[2]: ExpressionStatement[212,233]
        expression: ChainExpression[212,232]
          expression: MemberExpression[212,232]
            object: MemberExpression[212,225] optional
              object: Identifier[212,218] name="object"
              property: Identifier[220,225] name="first"
            property: Identifier[226,232] name="length"
      body[3]: ReturnStatement[235,244]
        argument: Literal[242,243] value=1 raw="1"
  body[2]: ExpressionStatement[247,351]
    expression: CallExpression[247,350]
      callee: Identifier[247,251] name="read"
      arguments: ObjectExpression[252,349]
        properties[0]: Property[255,305] kind="get"
          key: Identifier[259,264] name="first"
          value: FunctionExpression[264,305]
            body: BlockStatement[267,305]
              body[0]: ExpressionStatement[271,289]
                expression: CallExpression[271,288]
                  callee: MemberExpression[271,279]
                    object: Identifier[271,274] name="log"
                    property: Identifier[275,279] name="push"
                  arguments: Literal[280,287] value="first" raw="\"first\""
              body[1]: ReturnStatement[292,302]
                argument: Literal[299,301] raw="\"\""
        properties[1]: Property[308,347] kind="get"
          key: Identifier[312,318] name="second"
          value: FunctionExpression[318,347]
            body: BlockStatement[321,347]
              body: ExpressionStatement[325,344]
                expression: CallExpression[325,343]
                  callee: MemberExpression[325,333]
                    object: Identifier[325,328] name="log"
                    property: Identifier[329,333] name="push"
                  arguments: Literal[334,342] value="second" raw="\"second\""
  body[3]: ExpressionStatement[352,363]
    expression: CallExpression[352,362]
      callee: Identifier[352,356] name="read"
      arguments: Literal[357,361] raw="null"
  body[4]: ExpressionStatement[364,388]
    expression: CallExpression[364,387]
      callee: MemberExpression[364,375]
        object: Identifier[364,371] name="console"
        property: Identifier[372,375] name="log"
      arguments: CallExpression[376,386]
        callee: MemberExpression[376,384]
          object: Identifier[376,379] name="log"
          property: Identifier[380,384] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function read(object) {
  object?.first;
  object?.["second"];
  object?.first.length;
  return 1;
}
read(
  {
    get first() {
      log.push("first");
      return "";
    },
    get second() {
      log.push("second");
    }
  }
);
read(null);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function read(object){object?.first;object?.["second"];object?.first.length;return 1}read({get first(){log.push("first");return""},get second(){log.push("second")}});read(null);console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_getters":false},"mangle":false}: code

```
var log=[];function read(object){return object?.first,object?.second,object?.first.length,1}read({get first(){log.push(`first`);return``},get second(){log.push(`second`)}}),read(null),console.log(log.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{"pure_getters":false,"toplevel":true},"mangle":{"toplevel":true}}: code

```
var e=[];function o(e){return e?.first,e?.second,e?.first.length,1}o({get first(){e.push(`first`);return``},get second(){e.push(`second`)}}),o(null),console.log(e.join());
```

## prints {"mode":"copy"}: code

```
// Under `pure_getters: false`, a read `?.` skips on `null` may still run a
// getter on what it reads: it stays, as a plain read does.
var log = [];
function read(object) {
	object?.first;
	object?.["second"];
	object?.first.length;
	return 1;
}
read({
	get first() {
		log.push("first");
		return "";
	},
	get second() {
		log.push("second");
	}
});
read(null);
console.log(log.join());

```
