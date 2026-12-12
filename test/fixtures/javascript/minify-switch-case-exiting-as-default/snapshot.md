## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,31] ([31,32] name[32,36] )[36,37] {[38,39] switch[41,47] ([48,49] name[49,53] )[53,54] {[55,56] case[59,63] string[64,71|65,70]="paste" :[71,72] return[76,82] null[83,87] ;[87,88] case[91,95] string[96,106|97,105]="keypress" :[106,107] name[111,116] .[116,117] name[117,121] ([121,122] name[122,126] )[126,127] ;[127,128] break[132,137] ;[137,138] default[141,148] :[148,149] return[153,159] null[160,164] ;[164,165] }[167,168] return[170,176] name[177,182] .[182,183] name[183,189] ;[189,190] }[191,192] name[193,200] .[200,201] name[201,204] ([204,205] name[205,211] ([211,212] string[212,219|213,218]="paste" )[219,220] ,[220,221] name[222,228] ([228,229] string[229,239|230,238]="keypress" )[239,240] ,[240,241] name[242,248] ([248,249] string[249,252|250,251]="x" )[252,253] ,[253,254] name[255,260] .[260,261] name[261,265] ([265,266] )[266,267] )[267,268] ;[268,269] end=270
```

## parses: tree

```
Program[0,270] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="calls"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,192]
    id: Identifier[25,31] name="events"
    params: Identifier[32,36] name="name"
    body: BlockStatement[38,192]
      body[0]: SwitchStatement[41,168]
        discriminant: Identifier[49,53] name="name"
        cases[0]: SwitchCase[59,88]
          test: Literal[64,71] value="paste" raw="\"paste\""
          consequent: ReturnStatement[76,88]
            argument: Literal[83,87] raw="null"
        cases[1]: SwitchCase[91,138]
          test: Literal[96,106] value="keypress" raw="\"keypress\""
          consequent[0]: ExpressionStatement[111,128]
            expression: CallExpression[111,127]
              callee: MemberExpression[111,121]
                object: Identifier[111,116] name="calls"
                property: Identifier[117,121] name="push"
              arguments: Identifier[122,126] name="name"
          consequent[1]: BreakStatement[132,138]
        cases[2]: SwitchCase[141,165]
          consequent: ReturnStatement[153,165]
            argument: Literal[160,164] raw="null"
      body[1]: ReturnStatement[170,190]
        argument: MemberExpression[177,189]
          object: Identifier[177,182] name="calls"
          property: Identifier[183,189] name="length"
  body[2]: ExpressionStatement[193,269]
    expression: CallExpression[193,268]
      callee: MemberExpression[193,204]
        object: Identifier[193,200] name="console"
        property: Identifier[201,204] name="log"
      arguments[0]: CallExpression[205,220]
        callee: Identifier[205,211] name="events"
        arguments: Literal[212,219] value="paste" raw="\"paste\""
      arguments[1]: CallExpression[222,240]
        callee: Identifier[222,228] name="events"
        arguments: Literal[229,239] value="keypress" raw="\"keypress\""
      arguments[2]: CallExpression[242,253]
        callee: Identifier[242,248] name="events"
        arguments: Literal[249,252] value="x" raw="\"x\""
      arguments[3]: CallExpression[255,267]
        callee: MemberExpression[255,265]
          object: Identifier[255,260] name="calls"
          property: Identifier[261,265] name="join"
```

## prints {"mode":"beautify"}: code

```
var calls = [];
function events(name) {
  switch (name) {
    case "paste":
    return null;
    case "keypress":
    calls.push(name);
    break;
    default:
    return null;
  }
  return calls.length;
}
console.log(events("paste"), events("keypress"), events("x"), calls.join());
```

## prints {"mode":"minify"}: code

```
var calls=[];function events(name){switch(name){case"paste":return null;case"keypress":calls.push(name);break;default:return null}return calls.length}console.log(events("paste"),events("keypress"),events("x"),calls.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var calls=[];function events(name){if(name==="keypress")calls.push(name);else return null;return calls.length}console.log(events("paste"),events("keypress"),events("x"),calls.join());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var calls=[];function events(name){if(name===`keypress`)calls.push(name);else return null;return calls.length}console.log(events(`paste`),events(`keypress`),events(`x`),calls.join());
```

## prints {"mode":"copy"}: code

```
var calls = [];
function events(name) {
	switch (name) {
		case "paste":
			return null;
		case "keypress":
			calls.push(name);
			break;
		default:
			return null;
	}
	return calls.length;
}
console.log(events("paste"), events("keypress"), events("x"), calls.join());

```
