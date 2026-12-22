## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] )[23,24] {[25,26] return[28,34] name[35,40] ;[40,41] }[42,43] function[44,52] name[53,56] ([56,57] name[57,62] )[62,63] {[64,65] name[67,74] .[74,75] name[75,78] ([78,79] name[79,84] )[84,85] ;[85,86] }[87,88] function[89,97] name[98,104] ([104,105] name[105,110] )[110,111] {[112,113] return[115,121] function[122,130] ([131,132] )[132,133] {[134,135] name[138,141] ([141,142] name[142,147] )[147,148] ;[148,149] }[151,152] ;[152,153] }[154,155] ([156,157] comment[157,172|159,170|157,159]/* name[173,181] ([181,182] function[182,190] ([191,192] )[192,193] {[194,195] name[197,200] ([200,201] string[201,209|202,208]="called" )[209,210] ;[210,211] }[212,213] )[213,214] )[214,215] ([215,216] )[216,217] ;[217,218] comment[219,234|221,232|219,221]/* ([235,236] num[236,237] ,[237,238] name[239,247] )[247,248] ([248,249] name[249,252] ([252,253] string[253,261|254,260]="effect" )[261,262] )[262,263] ;[263,264] ([265,266] comment[266,281|268,279|266,268]/* name[282,290] ([290,291] name[291,297] ([297,298] string[298,305|299,304]="plain" )[305,306] )[306,307] )[307,308] ([308,309] )[309,310] ;[310,311] ([312,313] comment[313,328|315,326|313,315]/* name[329,337] ?.[337,339] ([339,340] name[340,346] ([346,347] string[347,357|348,356]="optional" )[357,358] )[358,359] )[359,360] ([360,361] )[361,362] ;[362,363] end=364
```

## parses: tree

```
Program[0,364] sourceType="module"
  body[0]: FunctionDeclaration[0,43]
    id: Identifier[9,17] name="identity"
    params: Identifier[18,23] name="value"
    body: BlockStatement[25,43]
      body: ReturnStatement[28,41]
        argument: Identifier[35,40] name="value"
  body[1]: FunctionDeclaration[44,88]
    id: Identifier[53,56] name="log"
    params: Identifier[57,62] name="value"
    body: BlockStatement[64,88]
      body: ExpressionStatement[67,86]
        expression: CallExpression[67,85]
          callee: MemberExpression[67,78]
            object: Identifier[67,74] name="console"
            property: Identifier[75,78] name="log"
          arguments: Identifier[79,84] name="value"
  body[2]: FunctionDeclaration[89,155]
    id: Identifier[98,104] name="create"
    params: Identifier[105,110] name="value"
    body: BlockStatement[112,155]
      body: ReturnStatement[115,153]
        argument: FunctionExpression[122,152]
          body: BlockStatement[134,152]
            body: ExpressionStatement[138,149]
              expression: CallExpression[138,148]
                callee: Identifier[138,141] name="log"
                arguments: Identifier[142,147] name="value"
  body[3]: ExpressionStatement[156,218]
    expression: CallExpression[156,217]
      callee: CallExpression[173,214]
        callee: Identifier[173,181] name="identity"
        arguments: FunctionExpression[182,213]
          body: BlockStatement[194,213]
            body: ExpressionStatement[197,211]
              expression: CallExpression[197,210]
                callee: Identifier[197,200] name="log"
                arguments: Literal[201,209] value="called" raw="\"called\""
  body[4]: ExpressionStatement[235,264]
    expression: CallExpression[235,263]
      callee: SequenceExpression[236,247]
        expressions[0]: Literal[236,237] value=0 raw="0"
        expressions[1]: Identifier[239,247] name="identity"
      arguments: CallExpression[249,262]
        callee: Identifier[249,252] name="log"
        arguments: Literal[253,261] value="effect" raw="\"effect\""
  body[5]: ExpressionStatement[265,311]
    expression: CallExpression[265,310]
      callee: CallExpression[282,307]
        callee: Identifier[282,290] name="identity"
        arguments: CallExpression[291,306]
          callee: Identifier[291,297] name="create"
          arguments: Literal[298,305] value="plain" raw="\"plain\""
  body[6]: ExpressionStatement[312,363]
    expression: CallExpression[312,362]
      callee: ChainExpression[329,359]
        expression: CallExpression[329,359] optional
          callee: Identifier[329,337] name="identity"
          arguments: CallExpression[340,358]
            callee: Identifier[340,346] name="create"
            arguments: Literal[347,357] value="optional" raw="\"optional\""
```

## prints {"mode":"beautify"}: code

```
function identity(value) {
  return value;
}
function log(value) {
  console.log(value);
}
function create(value) {
  return function () {
    log(value);
  };
}
identity(function () {
  log("called");
})();
(0, identity)(log("effect"));
identity(create("plain"))();
(identity?.(create("optional")))();
```

## prints {"mode":"minify"}: code

```
function identity(value){return value}function log(value){console.log(value)}function create(value){return function(){log(value)}}identity(function(){log("called")})();(0,identity)(log("effect"));identity(create("plain"))();(identity?.(create("optional")))();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function log(value){console.log(value)}function create(value){return function(){log(value)}}log("called"),log("effect"),(0,create("plain"))(),create("optional")();
```

## prints {"mode":"copy"}: code

```
function identity(value) {
	return value;
}
function log(value) {
	console.log(value);
}
function create(value) {
	return function () {
		log(value);
	};
}
(/* @__PURE__ */ identity(function () {
	log("called");
}))();
/* @__PURE__ */ (0, identity)(log("effect"));
(/* @__PURE__ */ identity(create("plain")))();
(/* @__PURE__ */ identity?.(create("optional")))();

```
