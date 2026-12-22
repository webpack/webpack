## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] const[26,31] name[32,38] =[39,40] ([41,42] function[42,50] ([51,52] )[52,53] {[54,55] try[58,61] {[62,63] return[67,73] name[74,80] ([80,81] name[81,86] )[86,87] ;[87,88] }[91,92] catch[93,98] ([99,100] name[100,105] )[105,106] {[107,108] return[112,118] name[119,124] .[124,125] name[125,129] ;[129,130] }[133,134] }[136,137] )[137,138] ([138,139] )[139,140] ;[140,141] name[143,150] .[150,151] name[151,154] ([154,155] string[155,164|156,163]="failure" ,[164,165] name[166,172] )[172,173] ;[173,174] }[175,176] name[177,183] ([183,184] {[184,185] name[186,194] ([194,195] )[195,196] {[197,198] throw[199,204] new[205,208] name[209,214] ([214,215] string[215,227|216,226]="conversion" )[227,228] ;[228,229] }[230,231] }[232,233] )[233,234] ;[234,235] name[236,242] ([242,243] string[243,249|244,248]="text" )[249,250] ;[250,251] end=252
```

## parses: tree

```
Program[0,252] sourceType="module"
  body[0]: FunctionDeclaration[0,176]
    id: Identifier[9,15] name="report"
    params: Identifier[16,21] name="error"
    body: BlockStatement[23,176]
      body[0]: VariableDeclaration[26,141] kind="const"
        declarations: VariableDeclarator[32,140]
          id: Identifier[32,38] name="detail"
          init: CallExpression[41,140]
            callee: FunctionExpression[42,137]
              body: BlockStatement[54,137]
                body: TryStatement[58,134]
                  block: BlockStatement[62,92]
                    body: ReturnStatement[67,88]
                      argument: CallExpression[74,87]
                        callee: Identifier[74,80] name="String"
                        arguments: Identifier[81,86] name="error"
                  handler: CatchClause[93,134]
                    param: Identifier[100,105] name="other"
                    body: BlockStatement[107,134]
                      body: ReturnStatement[112,130]
                        argument: MemberExpression[119,129]
                          object: Identifier[119,124] name="other"
                          property: Identifier[125,129] name="name"
      body[1]: ExpressionStatement[143,174]
        expression: CallExpression[143,173]
          callee: MemberExpression[143,154]
            object: Identifier[143,150] name="console"
            property: Identifier[151,154] name="log"
          arguments[0]: Literal[155,164] value="failure" raw="\"failure\""
          arguments[1]: Identifier[166,172] name="detail"
  body[1]: ExpressionStatement[177,235]
    expression: CallExpression[177,234]
      callee: Identifier[177,183] name="report"
      arguments: ObjectExpression[184,233]
        properties: Property[186,231] method kind="init"
          key: Identifier[186,194] name="toString"
          value: FunctionExpression[194,231]
            body: BlockStatement[197,231]
              body: ThrowStatement[199,229]
                argument: NewExpression[205,228]
                  callee: Identifier[209,214] name="Error"
                  arguments: Literal[215,227] value="conversion" raw="\"conversion\""
  body[2]: ExpressionStatement[236,251]
    expression: CallExpression[236,250]
      callee: Identifier[236,242] name="report"
      arguments: Literal[243,249] value="text" raw="\"text\""
```

## prints {"mode":"beautify"}: code

```
function report(error) {
  const detail =
    function () {
      try {
        return String(error);
      } catch (other) {
        return other.name;
      }
    }();
  console.log("failure", detail);
}
report({
  toString() {
    throw new Error("conversion");
  },
});
report("text");
```

## prints {"mode":"minify"}: code

```
function report(error){const detail=function(){try{return String(error)}catch(other){return other.name}}();console.log("failure",detail)}report({toString(){throw new Error("conversion")}});report("text");
```

## prints {"mode":"minify","mangle":false}: code

```
function report(error){let detail=function(){try{return String(error)}catch(other){return other.name}}();console.log("failure",detail)}report({toString(){throw Error("conversion")}}),report("text");
```

## prints {"mode":"minify","mangle":true}: code

```
function report(r){let t=function(){try{return String(r)}catch(r){return r.name}}();console.log("failure",t)}report({toString(){throw Error("conversion")}}),report("text");
```

## prints {"mode":"copy"}: code

```
function report(error) {
	const detail = (function () {
		try {
			return String(error);
		} catch (other) {
			return other.name;
		}
	})();
	console.log("failure", detail);
}
report({ toString() { throw new Error("conversion"); } });
report("text");

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function report(error){let detail=function(){try{return String(error)}catch(other){return other.name}}();console.log("failure",detail)}report({toString(){throw Error("conversion")}}),report("text");
```
