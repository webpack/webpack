## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] name[20,27] .[27,28] name[28,31] ([31,32] string[32,40|33,39]="before" )[40,41] ;[41,42] var[44,47] name[48,53] =[54,55] string[56,63|57,62]="first" ;[63,64] function[66,74] name[75,79] ([79,80] )[80,81] {[82,83] return[86,92] name[93,98] ;[98,99] }[101,102] var[104,107] name[108,113] =[114,115] string[116,124|117,123]="second" ;[124,125] return[127,133] name[134,138] ([138,139] )[139,140] ;[140,141] }[142,143] name[144,151] .[151,152] name[152,155] ([155,156] name[156,161] ([161,162] )[162,163] )[163,164] ;[164,165] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: FunctionDeclaration[0,143]
    id: Identifier[9,14] name="outer"
    body: BlockStatement[17,143]
      body[0]: ExpressionStatement[20,42]
        expression: CallExpression[20,41]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments: Literal[32,40] value="before" raw="\"before\""
      body[1]: VariableDeclaration[44,64] kind="var"
        declarations: VariableDeclarator[48,63]
          id: Identifier[48,53] name="value"
          init: Literal[56,63] value="first" raw="\"first\""
      body[2]: FunctionDeclaration[66,102]
        id: Identifier[75,79] name="read"
        body: BlockStatement[82,102]
          body: ReturnStatement[86,99]
            argument: Identifier[93,98] name="value"
      body[3]: VariableDeclaration[104,125] kind="var"
        declarations: VariableDeclarator[108,124]
          id: Identifier[108,113] name="value"
          init: Literal[116,124] value="second" raw="\"second\""
      body[4]: ReturnStatement[127,141]
        argument: CallExpression[134,140]
          callee: Identifier[134,138] name="read"
  body[1]: ExpressionStatement[144,165]
    expression: CallExpression[144,164]
      callee: MemberExpression[144,155]
        object: Identifier[144,151] name="console"
        property: Identifier[152,155] name="log"
      arguments: CallExpression[156,163]
        callee: Identifier[156,161] name="outer"
```

## prints {"mode":"beautify"}: code

```
function outer() {
  console.log("before");
  var value = "first";
  function read() {
    return value;
  }
  var value = "second";
  return read();
}
console.log(outer());
```

## prints {"mode":"minify"}: code

```
function outer(){console.log("before");var value="first";function read(){return value}var value="second";return read()}console.log(outer());
```

## prints {"mode":"minify","compress":true,"mangle":false,"module":false}: code

```
function outer(){return console.log("before"),"second"}console.log(outer());
```

## prints {"mode":"copy"}: code

```
function outer() {
	console.log("before");
	var value = "first";
	function read() {
		return value;
	}
	var value = "second";
	return read();
}
console.log(outer());

```
