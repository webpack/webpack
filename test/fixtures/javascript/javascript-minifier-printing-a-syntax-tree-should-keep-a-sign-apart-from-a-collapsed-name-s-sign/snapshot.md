## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,17] ,[17,18] name[19,20] )[20,21] {[22,23] var[25,28] name[29,30] =[31,32] +/-[33,34] name[34,35] ([35,36] )[36,37] ;[37,38] return[40,46] name[47,48] ([48,49] +/-[49,50] name[50,51] )[51,52] ;[52,53] }[54,55] function[56,64] name[65,69] ([69,70] name[70,71] )[71,72] {[73,74] var[76,79] name[80,81] =[82,83] +/-[84,85] name[85,86] ([86,87] )[87,88] ;[88,89] return[91,97] +/-[98,99] name[99,100] ;[100,101] }[102,103] function[104,112] name[113,120] ([120,121] )[121,122] {[123,124] var[126,129] name[130,131] =[132,133] +/-[134,135] num[135,136] ;[136,137] return[139,145] +/-[146,147] name[147,148] ;[148,149] }[150,151] function[152,160] name[161,167] ([167,168] name[168,169] )[169,170] {[171,172] var[174,177] name[178,179] =[180,181] ++/--[182,184] name[184,185] .[185,186] name[186,187] ;[187,188] return[190,196] +/-[197,198] name[198,199] ;[199,200] }[201,202] name[203,210] .[210,211] name[211,214] ([214,215] name[217,223] ([223,224] ([224,225] name[225,226] )[226,227] =>[228,230] name[231,232] ,[232,233] ([234,235] )[235,236] =>[237,239] num[240,241] )[241,242] ,[242,243] name[245,249] ([249,250] ([250,251] )[251,252] =>[253,255] num[256,257] )[257,258] ,[258,259] name[261,268] ([268,269] )[269,270] ,[270,271] name[273,279] ([279,280] {[280,281] name[282,283] :[283,284] num[285,286] }[287,288] )[288,289] )[290,291] ;[291,292] end=293
```

## parses: tree

```
Program[0,293] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,15] name="negate"
    params[0]: Identifier[16,17] name="g"
    params[1]: Identifier[19,20] name="f"
    body: BlockStatement[22,55]
      body[0]: VariableDeclaration[25,38] kind="var"
        declarations: VariableDeclarator[29,37]
          id: Identifier[29,30] name="x"
          init: UnaryExpression[33,37] prefix operator="-"
            argument: CallExpression[34,37]
              callee: Identifier[34,35] name="f"
      body[1]: ReturnStatement[40,53]
        argument: CallExpression[47,52]
          callee: Identifier[47,48] name="g"
          arguments: UnaryExpression[49,51] prefix operator="-"
            argument: Identifier[50,51] name="x"
  body[1]: FunctionDeclaration[56,103]
    id: Identifier[65,69] name="plus"
    params: Identifier[70,71] name="f"
    body: BlockStatement[73,103]
      body[0]: VariableDeclaration[76,89] kind="var"
        declarations: VariableDeclarator[80,88]
          id: Identifier[80,81] name="x"
          init: UnaryExpression[84,88] prefix operator="+"
            argument: CallExpression[85,88]
              callee: Identifier[85,86] name="f"
      body[1]: ReturnStatement[91,101]
        argument: UnaryExpression[98,100] prefix operator="+"
          argument: Identifier[99,100] name="x"
  body[2]: FunctionDeclaration[104,151]
    id: Identifier[113,120] name="literal"
    body: BlockStatement[123,151]
      body[0]: VariableDeclaration[126,137] kind="var"
        declarations: VariableDeclarator[130,136]
          id: Identifier[130,131] name="x"
          init: UnaryExpression[134,136] prefix operator="-"
            argument: Literal[135,136] value=1 raw="1"
      body[1]: ReturnStatement[139,149]
        argument: UnaryExpression[146,148] prefix operator="-"
          argument: Identifier[147,148] name="x"
  body[3]: FunctionDeclaration[152,202]
    id: Identifier[161,167] name="update"
    params: Identifier[168,169] name="f"
    body: BlockStatement[171,202]
      body[0]: VariableDeclaration[174,188] kind="var"
        declarations: VariableDeclarator[178,187]
          id: Identifier[178,179] name="x"
          init: UpdateExpression[182,187] prefix operator="--"
            argument: MemberExpression[184,187]
              object: Identifier[184,185] name="f"
              property: Identifier[186,187] name="a"
      body[1]: ReturnStatement[190,200]
        argument: UnaryExpression[197,199] prefix operator="-"
          argument: Identifier[198,199] name="x"
  body[4]: ExpressionStatement[203,292]
    expression: CallExpression[203,291]
      callee: MemberExpression[203,214]
        object: Identifier[203,210] name="console"
        property: Identifier[211,214] name="log"
      arguments[0]: CallExpression[217,242]
        callee: Identifier[217,223] name="negate"
        arguments[0]: ArrowFunctionExpression[224,232] expression
          params: Identifier[225,226] name="a"
          body: Identifier[231,232] name="a"
        arguments[1]: ArrowFunctionExpression[234,241] expression
          body: Literal[240,241] value=1 raw="1"
      arguments[1]: CallExpression[245,258]
        callee: Identifier[245,249] name="plus"
        arguments: ArrowFunctionExpression[250,257] expression
          body: Literal[256,257] value=2 raw="2"
      arguments[2]: CallExpression[261,270]
        callee: Identifier[261,268] name="literal"
      arguments[3]: CallExpression[273,289]
        callee: Identifier[273,279] name="update"
        arguments: ObjectExpression[280,288]
          properties: Property[282,286] kind="init"
            key: Identifier[282,283] name="a"
            value: Literal[285,286] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function negate(g, f) {
  var x = -f();
  return g(-x);
}
function plus(f) {
  var x = +f();
  return +x;
}
function literal() {
  var x = -1;
  return -x;
}
function update(f) {
  var x = --f.a;
  return -x;
}
console.log(
  negate((a) => a, () => 1),
  plus(() => 2),
  literal(),
  update({ a: 3 })
);
```

## prints {"mode":"minify"}: code

```
function negate(g,f){var x=-f();return g(-x)}function plus(f){var x=+f();return+x}function literal(){var x=-1;return-x}function update(f){var x=--f.a;return-x}console.log(negate(a=>a,()=>1),plus(()=>2),literal(),update({a:3}));
```

## prints {"mode":"copy"}: code

```
function negate(g, f) {
	var x = -f();
	return g(-x);
}
function plus(f) {
	var x = +f();
	return +x;
}
function literal() {
	var x = -1;
	return -x;
}
function update(f) {
	var x = --f.a;
	return -x;
}
console.log(
	negate((a) => a, () => 1),
	plus(() => 2),
	literal(),
	update({ a: 3 })
);

```
