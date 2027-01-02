## tokenizes: tokens

```
try[0,3] {[4,5] name[7,14] .[14,15] name[15,18] ([18,19] typeof[19,25] name[26,30] ==/!=/===/!==[31,34] string[35,46|36,45]="undefined" )[46,47] ;[47,48] name[50,53] name[54,58] ;[58,59] }[60,61] catch[62,67] ([68,69] name[69,74] )[74,75] {[76,77] name[79,86] .[86,87] name[87,90] ([90,91] name[91,96] .[96,97] name[97,101] )[101,102] ;[102,103] }[104,105] function[106,114] name[115,120] ([120,121] name[121,126] )[126,127] {[128,129] function[131,139] name[140,145] ([145,146] )[146,147] {[148,149] return[152,158] typeof[159,165] name[166,171] ==/!=/===/!==[172,175] string[176,187|177,186]="undefined" ;[187,188] }[190,191] name[193,196] name[197,202] =[203,204] name[205,210] ||[211,213] null[214,218] ;[218,219] return[221,227] [[228,229] name[229,234] ,[234,235] name[236,241] ][241,242] ;[242,243] }[244,245] name[246,253] .[253,254] name[254,257] ([257,258] name[258,263] ([263,264] null[264,268] )[268,269] [[269,270] num[270,271] ][271,272] ([272,273] )[273,274] ,[274,275] name[276,281] ([281,282] name[282,291] )[291,292] [[292,293] num[293,294] ][294,295] ([295,296] )[296,297] )[297,298] ;[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: TryStatement[0,105]
    block: BlockStatement[4,61]
      body[0]: ExpressionStatement[7,48]
        expression: CallExpression[7,47]
          callee: MemberExpression[7,18]
            object: Identifier[7,14] name="console"
            property: Identifier[15,18] name="log"
          arguments: BinaryExpression[19,46] operator="!=="
            left: UnaryExpression[19,30] prefix operator="typeof"
              argument: Identifier[26,30] name="late"
            right: Literal[35,46] value="undefined" raw="\"undefined\""
      body[1]: VariableDeclaration[50,59] kind="let"
        declarations: VariableDeclarator[54,58]
          id: Identifier[54,58] name="late"
    handler: CatchClause[62,105]
      param: Identifier[69,74] name="error"
      body: BlockStatement[76,105]
        body: ExpressionStatement[79,103]
          expression: CallExpression[79,102]
            callee: MemberExpression[79,90]
              object: Identifier[79,86] name="console"
              property: Identifier[87,90] name="log"
            arguments: MemberExpression[91,101]
              object: Identifier[91,96] name="error"
              property: Identifier[97,101] name="name"
  body[1]: FunctionDeclaration[106,245]
    id: Identifier[115,120] name="later"
    params: Identifier[121,126] name="value"
    body: BlockStatement[128,245]
      body[0]: FunctionDeclaration[131,191]
        id: Identifier[140,145] name="check"
        body: BlockStatement[148,191]
          body: ReturnStatement[152,188]
            argument: BinaryExpression[159,187] operator="==="
              left: UnaryExpression[159,171] prefix operator="typeof"
                argument: Identifier[166,171] name="local"
              right: Literal[176,187] value="undefined" raw="\"undefined\""
      body[1]: VariableDeclaration[193,219] kind="let"
        declarations: VariableDeclarator[197,218]
          id: Identifier[197,202] name="local"
          init: LogicalExpression[205,218] operator="||"
            left: Identifier[205,210] name="value"
            right: Literal[214,218] raw="null"
      body[2]: ReturnStatement[221,243]
        argument: ArrayExpression[228,242]
          elements[0]: Identifier[229,234] name="check"
          elements[1]: Identifier[236,241] name="local"
  body[2]: ExpressionStatement[246,299]
    expression: CallExpression[246,298]
      callee: MemberExpression[246,257]
        object: Identifier[246,253] name="console"
        property: Identifier[254,257] name="log"
      arguments[0]: CallExpression[258,274]
        callee: MemberExpression[258,272] computed
          object: CallExpression[258,269]
            callee: Identifier[258,263] name="later"
            arguments: Literal[264,268] raw="null"
          property: Literal[270,271] value=0 raw="0"
      arguments[1]: CallExpression[276,297]
        callee: MemberExpression[276,295] computed
          object: CallExpression[276,292]
            callee: Identifier[276,281] name="later"
            arguments: Identifier[282,291] name="undefined"
          property: Literal[293,294] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
try {
  console.log(typeof late !== "undefined");
  let late;
} catch (error) {
  console.log(error.name);
}
function later(value) {
  function check() {
    return typeof local === "undefined";
  }
  let local = value || null;
  return [check, local];
}
console.log(later(null)[0](), later(undefined)[0]());
```

## prints {"mode":"minify"}: code

```
try{console.log(typeof late!=="undefined");let late}catch(error){console.log(error.name)}function later(value){function check(){return typeof local==="undefined"}let local=value||null;return[check,local]}console.log(later(null)[0](),later(undefined)[0]());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
try{console.log("u">typeof e);let e}catch(e){console.log(e.name)}function later(e){let l=e||null;return[function(){return"u"<typeof l},l]}console.log(later(null)[0](),later(void 0)[0]());
```

## prints {"mode":"copy"}: code

```
try {
	console.log(typeof late !== "undefined");
	let late;
} catch (error) {
	console.log(error.name);
}
function later(value) {
	function check() {
		return typeof local === "undefined";
	}
	let local = value || null;
	return [check, local];
}
console.log(later(null)[0](), later(undefined)[0]());

```
