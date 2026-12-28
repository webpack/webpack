## tokenizes: tokens

```
comment[0,73|2,73|0,2]// function[74,82] name[83,87] ([87,88] )[88,89] {[90,91] var[93,96] name[97,100] ;[100,101] if[103,105] ([106,107] !/~[107,108] name[108,111] )[111,112] name[113,120] .[120,121] name[121,124] ([124,125] num[125,126] )[126,127] ;[127,128] name[130,137] .[137,138] name[138,141] ([141,142] num[142,143] )[143,144] ;[144,145] }[146,147] function[148,156] name[157,162] ([162,163] name[163,164] ,[164,165] name[166,167] )[167,168] {[169,170] return[172,178] [[179,180] !/~[180,181] name[181,182] ,[182,183] typeof[184,190] name[191,192] ,[192,193] !/~[194,195] name[195,196] ][196,197] ;[197,198] }[199,200] function[201,209] name[210,217] ([217,218] name[218,219] )[219,220] {[221,222] var[224,227] name[228,231] ;[231,232] if[234,236] ([237,238] name[238,239] )[239,240] name[241,244] =[245,246] num[247,248] ;[248,249] return[251,257] !/~[258,259] name[259,262] ;[262,263] }[264,265] function[266,274] name[275,281] ([281,282] )[282,283] {[284,285] var[287,290] name[291,300] =[301,302] num[303,304] ;[304,305] return[307,313] !/~[314,315] name[315,324] ;[324,325] }[326,327] name[328,332] ([332,333] )[333,334] ;[334,335] name[336,343] .[343,344] name[344,347] ([347,348] name[348,353] ([353,354] num[354,355] )[355,356] ,[356,357] name[358,365] ([365,366] num[366,367] )[367,368] ,[368,369] name[370,377] ([377,378] num[378,379] )[379,380] ,[380,381] name[382,388] ([388,389] )[389,390] )[390,391] ;[391,392] end=393
```

## parses: tree

```
Program[0,393] sourceType="module"
  body[0]: FunctionDeclaration[74,147]
    id: Identifier[83,87] name="test"
    body: BlockStatement[90,147]
      body[0]: VariableDeclaration[93,101] kind="var"
        declarations: VariableDeclarator[97,100]
          id: Identifier[97,100] name="bar"
      body[1]: IfStatement[103,128]
        test: UnaryExpression[107,111] prefix operator="!"
          argument: Identifier[108,111] name="bar"
        consequent: ExpressionStatement[113,128]
          expression: CallExpression[113,127]
            callee: MemberExpression[113,124]
              object: Identifier[113,120] name="console"
              property: Identifier[121,124] name="log"
            arguments: Literal[125,126] value=1 raw="1"
      body[2]: ExpressionStatement[130,145]
        expression: CallExpression[130,144]
          callee: MemberExpression[130,141]
            object: Identifier[130,137] name="console"
            property: Identifier[138,141] name="log"
          arguments: Literal[142,143] value=2 raw="2"
  body[1]: FunctionDeclaration[148,200]
    id: Identifier[157,162] name="param"
    params[0]: Identifier[163,164] name="a"
    params[1]: Identifier[166,167] name="b"
    body: BlockStatement[169,200]
      body: ReturnStatement[172,198]
        argument: ArrayExpression[179,197]
          elements[0]: UnaryExpression[180,182] prefix operator="!"
            argument: Identifier[181,182] name="b"
          elements[1]: UnaryExpression[184,192] prefix operator="typeof"
            argument: Identifier[191,192] name="b"
          elements[2]: UnaryExpression[194,196] prefix operator="!"
            argument: Identifier[195,196] name="a"
  body[2]: FunctionDeclaration[201,265]
    id: Identifier[210,217] name="written"
    params: Identifier[218,219] name="c"
    body: BlockStatement[221,265]
      body[0]: VariableDeclaration[224,232] kind="var"
        declarations: VariableDeclarator[228,231]
          id: Identifier[228,231] name="bar"
      body[1]: IfStatement[234,249]
        test: Identifier[238,239] name="c"
        consequent: ExpressionStatement[241,249]
          expression: AssignmentExpression[241,248] operator="="
            left: Identifier[241,244] name="bar"
            right: Literal[247,248] value=1 raw="1"
      body[2]: ReturnStatement[251,263]
        argument: UnaryExpression[258,262] prefix operator="!"
          argument: Identifier[259,262] name="bar"
  body[3]: FunctionDeclaration[266,327]
    id: Identifier[275,281] name="shadow"
    body: BlockStatement[284,327]
      body[0]: VariableDeclaration[287,305] kind="var"
        declarations: VariableDeclarator[291,304]
          id: Identifier[291,300] name="undefined"
          init: Literal[303,304] value=1 raw="1"
      body[1]: ReturnStatement[307,325]
        argument: UnaryExpression[314,324] prefix operator="!"
          argument: Identifier[315,324] name="undefined"
  body[4]: ExpressionStatement[328,335]
    expression: CallExpression[328,334]
      callee: Identifier[328,332] name="test"
  body[5]: ExpressionStatement[336,392]
    expression: CallExpression[336,391]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments[0]: CallExpression[348,356]
        callee: Identifier[348,353] name="param"
        arguments: Literal[354,355] value=1 raw="1"
      arguments[1]: CallExpression[358,368]
        callee: Identifier[358,365] name="written"
        arguments: Literal[366,367] value=1 raw="1"
      arguments[2]: CallExpression[370,380]
        callee: Identifier[370,377] name="written"
        arguments: Literal[378,379] value=0 raw="0"
      arguments[3]: CallExpression[382,390]
        callee: Identifier[382,388] name="shadow"
```

## prints {"mode":"beautify"}: code

```
function test() {
  var bar;
  if (!bar) console.log(1);
  console.log(2);
}
function param(a, b) {
  return [!b, typeof b, !a];
}
function written(c) {
  var bar;
  if (c) bar = 1;
  return !bar;
}
function shadow() {
  var undefined = 1;
  return !undefined;
}
test();
console.log(param(1), written(1), written(0), shadow());
```

## prints {"mode":"minify"}: code

```
function test(){var bar;if(!bar)console.log(1);console.log(2)}function param(a,b){return[!b,typeof b,!a]}function written(c){var bar;if(c)bar=1;return!bar}function shadow(){var undefined=1;return!undefined}test();console.log(param(1),written(1),written(0),shadow());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function test(){console.log(1),console.log(2)}function param(a,b){return[!b,typeof b,!a]}function written(c){var bar;return c&&(bar=1),!bar}function shadow(){return!1}test(),console.log(param(1),written(1),written(0),shadow());
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
function written(n){var r;return n&&(r=1),!r}console.log(1),console.log(2),console.log(function(r){return[!0,typeof r,!1]}(),written(1),written(0),!1);
```

## prints {"mode":"copy"}: code

```
// `!` of a local nothing sets is `true`, and `typeof` of it "undefined".
function test() {
	var bar;
	if (!bar) console.log(1);
	console.log(2);
}
function param(a, b) {
	return [!b, typeof b, !a];
}
function written(c) {
	var bar;
	if (c) bar = 1;
	return !bar;
}
function shadow() {
	var undefined = 1;
	return !undefined;
}
test();
console.log(param(1), written(1), written(0), shadow());

```
