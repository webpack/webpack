## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,20] ,[20,21] name[22,26] )[26,27] {[28,29] var[31,34] name[35,40] =[41,42] name[43,49] .[49,50] name[50,55] ([55,56] )[56,57] ;[57,58] if[60,62] ([63,64] false[64,69] )[69,70] {[71,72] name[75,82] .[82,83] name[83,86] ([86,87] string[87,94|88,93]="never" )[94,95] ;[95,96] }[98,99] return[101,107] name[108,112] ([112,113] name[113,118] )[118,119] ;[119,120] }[121,122] name[123,127] ([127,128] [[128,129] num[129,130] ,[130,131] num[132,133] ][133,134] ,[134,135] name[136,143] .[143,144] name[144,147] )[147,148] ;[148,149] end=150
```

## parses: tree

```
Program[0,150] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,13] name="read"
    params[0]: Identifier[14,20] name="source"
    params[1]: Identifier[22,26] name="show"
    body: BlockStatement[28,122]
      body[0]: VariableDeclaration[31,58] kind="var"
        declarations: VariableDeclarator[35,57]
          id: Identifier[35,40] name="value"
          init: CallExpression[43,57]
            callee: MemberExpression[43,55]
              object: Identifier[43,49] name="source"
              property: Identifier[50,55] name="shift"
      body[1]: IfStatement[60,99]
        test: Literal[64,69] value=false raw="false"
        consequent: BlockStatement[71,99]
          body: ExpressionStatement[75,96]
            expression: CallExpression[75,95]
              callee: MemberExpression[75,86]
                object: Identifier[75,82] name="console"
                property: Identifier[83,86] name="log"
              arguments: Literal[87,94] value="never" raw="\"never\""
      body[2]: ReturnStatement[101,120]
        argument: CallExpression[108,119]
          callee: Identifier[108,112] name="show"
          arguments: Identifier[113,118] name="value"
  body[1]: ExpressionStatement[123,149]
    expression: CallExpression[123,148]
      callee: Identifier[123,127] name="read"
      arguments[0]: ArrayExpression[128,134]
        elements[0]: Literal[129,130] value=1 raw="1"
        elements[1]: Literal[132,133] value=2 raw="2"
      arguments[1]: MemberExpression[136,147]
        object: Identifier[136,143] name="console"
        property: Identifier[144,147] name="log"
```

## prints {"mode":"beautify"}: code

```
function read(source, show) {
  var value = source.shift();
  if (false) {
    console.log("never");
  }
  return show(value);
}
read([1, 2], console.log);
```

## prints {"mode":"minify"}: code

```
function read(source,show){var value=source.shift();if(false){console.log("never")}return show(value)}read([1,2],console.log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function read(source,show){return show(source.shift())}read([1,2],console.log);
```

## prints {"mode":"copy"}: code

```
function read(source, show) {
	var value = source.shift();
	if (false) {
		console.log("never");
	}
	return show(value);
}
read([1, 2], console.log);

```
