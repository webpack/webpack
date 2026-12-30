## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] var[20,23] name[24,29] ;[29,30] name[32,39] .[39,40] name[40,43] ([43,44] string[44,52|45,51]="before" )[52,53] ;[53,54] name[56,61] .[61,62] name[62,69] ;[69,70] }[71,72] try[73,76] {[77,78] name[80,85] ([85,86] )[86,87] ;[87,88] }[89,90] catch[91,96] ([97,98] name[98,103] )[103,104] {[105,106] name[108,115] .[115,116] name[116,119] ([119,120] name[120,125] .[125,126] name[126,130] )[130,131] ;[131,132] }[133,134] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: FunctionDeclaration[0,72]
    id: Identifier[9,14] name="check"
    body: BlockStatement[17,72]
      body[0]: VariableDeclaration[20,30] kind="var"
        declarations: VariableDeclarator[24,29]
          id: Identifier[24,29] name="local"
      body[1]: ExpressionStatement[32,54]
        expression: CallExpression[32,53]
          callee: MemberExpression[32,43]
            object: Identifier[32,39] name="console"
            property: Identifier[40,43] name="log"
          arguments: Literal[44,52] value="before" raw="\"before\""
      body[2]: ExpressionStatement[56,70]
        expression: MemberExpression[56,69]
          object: Identifier[56,61] name="local"
          property: Identifier[62,69] name="missing"
  body[1]: TryStatement[73,134]
    block: BlockStatement[77,90]
      body: ExpressionStatement[80,88]
        expression: CallExpression[80,87]
          callee: Identifier[80,85] name="check"
    handler: CatchClause[91,134]
      param: Identifier[98,103] name="error"
      body: BlockStatement[105,134]
        body: ExpressionStatement[108,132]
          expression: CallExpression[108,131]
            callee: MemberExpression[108,119]
              object: Identifier[108,115] name="console"
              property: Identifier[116,119] name="log"
            arguments: MemberExpression[120,130]
              object: Identifier[120,125] name="error"
              property: Identifier[126,130] name="name"
```

## prints {"mode":"beautify"}: code

```
function check() {
  var local;
  console.log("before");
  local.missing;
}
try {
  check();
} catch (error) {
  console.log(error.name);
}
```

## prints {"mode":"minify"}: code

```
function check(){var local;console.log("before");local.missing}try{check()}catch(error){console.log(error.name)}
```

## prints {"mode":"minify","compress":true,"mangle":true,"module":false}: code

```
function check(){console.log("before"),(void 0).missing}try{check()}catch(o){console.log(o.name)}
```

## prints {"mode":"copy"}: code

```
function check() {
	var local;
	console.log("before");
	local.missing;
}
try {
	check();
} catch (error) {
	console.log(error.name);
}

```
