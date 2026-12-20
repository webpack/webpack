## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] var[24,27] name[28,32] ;[32,33] return[35,41] name[42,46] ?[47,48] name[49,53] ([53,54] name[54,59] )[59,60] :[61,62] name[63,68] ;[68,69] }[70,71] function[72,80] name[81,85] ([85,86] name[86,91] )[91,92] {[93,94] name[96,99] name[100,104] ;[104,105] if[107,109] ([110,111] name[111,115] )[115,116] name[117,121] ([121,122] name[122,127] )[127,128] ;[128,129] return[131,137] name[138,142] ??[143,145] name[146,151] ;[151,152] }[153,154] function[155,163] name[164,169] ([169,170] name[170,175] )[175,176] {[177,178] var[180,183] name[184,188] ;[188,189] return[191,197] [[198,199] name[199,203] ?[204,205] num[206,207] :[208,209] num[210,211] ,[211,212] !/~[213,214] name[214,218] ,[218,219] name[220,224] ==/!=/===/!==[225,227] null[228,232] ,[232,233] name[234,238] ||[239,241] name[242,247] ][247,248] ;[248,249] }[250,251] name[252,259] .[259,260] name[260,263] ([263,264] name[264,268] ([268,269] num[269,270] )[270,271] ,[271,272] name[273,277] ([277,278] num[278,279] )[279,280] ,[280,281] name[282,287] ([287,288] num[288,289] )[289,290] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: FunctionDeclaration[0,71]
    id: Identifier[9,13] name="pick"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,71]
      body[0]: VariableDeclaration[24,33] kind="var"
        declarations: VariableDeclarator[28,32]
          id: Identifier[28,32] name="hook"
      body[1]: ReturnStatement[35,69]
        argument: ConditionalExpression[42,68]
          test: Identifier[42,46] name="hook"
          consequent: CallExpression[49,60]
            callee: Identifier[49,53] name="hook"
            arguments: Identifier[54,59] name="value"
          alternate: Identifier[63,68] name="value"
  body[1]: FunctionDeclaration[72,154]
    id: Identifier[81,85] name="wrap"
    params: Identifier[86,91] name="value"
    body: BlockStatement[93,154]
      body[0]: VariableDeclaration[96,105] kind="let"
        declarations: VariableDeclarator[100,104]
          id: Identifier[100,104] name="hook"
      body[1]: IfStatement[107,129]
        test: Identifier[111,115] name="hook"
        consequent: ExpressionStatement[117,129]
          expression: CallExpression[117,128]
            callee: Identifier[117,121] name="hook"
            arguments: Identifier[122,127] name="value"
      body[2]: ReturnStatement[131,152]
        argument: LogicalExpression[138,151] operator="??"
          left: Identifier[138,142] name="hook"
          right: Identifier[146,151] name="value"
  body[2]: FunctionDeclaration[155,251]
    id: Identifier[164,169] name="count"
    params: Identifier[170,175] name="value"
    body: BlockStatement[177,251]
      body[0]: VariableDeclaration[180,189] kind="var"
        declarations: VariableDeclarator[184,188]
          id: Identifier[184,188] name="hook"
      body[1]: ReturnStatement[191,249]
        argument: ArrayExpression[198,248]
          elements[0]: ConditionalExpression[199,211]
            test: Identifier[199,203] name="hook"
            consequent: Literal[206,207] value=1 raw="1"
            alternate: Literal[210,211] value=2 raw="2"
          elements[1]: UnaryExpression[213,218] prefix operator="!"
            argument: Identifier[214,218] name="hook"
          elements[2]: BinaryExpression[220,232] operator="=="
            left: Identifier[220,224] name="hook"
            right: Literal[228,232] raw="null"
          elements[3]: LogicalExpression[234,247] operator="||"
            left: Identifier[234,238] name="hook"
            right: Identifier[242,247] name="value"
  body[3]: ExpressionStatement[252,292]
    expression: CallExpression[252,291]
      callee: MemberExpression[252,263]
        object: Identifier[252,259] name="console"
        property: Identifier[260,263] name="log"
      arguments[0]: CallExpression[264,271]
        callee: Identifier[264,268] name="pick"
        arguments: Literal[269,270] value=1 raw="1"
      arguments[1]: CallExpression[273,280]
        callee: Identifier[273,277] name="wrap"
        arguments: Literal[278,279] value=2 raw="2"
      arguments[2]: CallExpression[282,290]
        callee: Identifier[282,287] name="count"
        arguments: Literal[288,289] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function pick(value) {
  var hook;
  return hook ? hook(value) : value;
}
function wrap(value) {
  let hook;
  if (hook) hook(value);
  return hook ?? value;
}
function count(value) {
  var hook;
  return [hook ? 1 : 2, !hook, hook == null, hook || value];
}
console.log(pick(1), wrap(2), count(3));
```

## prints {"mode":"minify"}: code

```
function pick(value){var hook;return hook?hook(value):value}function wrap(value){let hook;if(hook)hook(value);return hook??value}function count(value){var hook;return[hook?1:2,!hook,hook==null,hook||value]}console.log(pick(1),wrap(2),count(3));
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
function pick(value){return value}function wrap(value){return value}function count(value){return[2,!0,!0,value]}console.log(pick(1),wrap(2),count(3));
```

## prints {"mode":"copy"}: code

```
function pick(value) {
	var hook;
	return hook ? hook(value) : value;
}
function wrap(value) {
	let hook;
	if (hook) hook(value);
	return hook ?? value;
}
function count(value) {
	var hook;
	return [hook ? 1 : 2, !hook, hook == null, hook || value];
}
console.log(pick(1), wrap(2), count(3));

```
