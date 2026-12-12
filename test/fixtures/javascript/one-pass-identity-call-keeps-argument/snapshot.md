## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="made" )[37,38] ;[38,39] return[41,47] num[48,49] ;[49,50] }[51,52] function[53,61] name[62,66] ([66,67] name[67,68] )[68,69] {[70,71] return[73,79] name[80,81] ;[81,82] }[83,84] var[85,88] name[89,94] ;[94,95] name[96,101] =[102,103] name[104,108] ([108,109] )[109,110] ;[110,111] name[112,119] .[119,120] name[120,123] ([123,124] name[124,128] ([128,129] name[129,134] )[134,135] )[135,136] ;[136,137] function[138,146] name[147,152] ([152,153] name[153,154] ,[154,155] name[156,157] )[157,158] {[159,160] return[162,168] name[169,170] ;[170,171] }[172,173] var[174,177] name[178,183] =[184,185] name[186,190] ([190,191] )[191,192] ;[192,193] name[194,201] .[201,202] name[202,205] ([205,206] name[206,211] ([211,212] name[212,217] ,[217,218] num[219,220] )[220,221] ,[221,222] name[223,228] ([228,229] name[229,234] ,[234,235] num[236,237] )[237,238] )[238,239] ;[239,240] end=241
```

## parses: tree

```
Program[0,241] sourceType="module"
  body[0]: FunctionDeclaration[0,52]
    id: Identifier[9,13] name="make"
    body: BlockStatement[16,52]
      body[0]: ExpressionStatement[19,39]
        expression: CallExpression[19,38]
          callee: MemberExpression[19,30]
            object: Identifier[19,26] name="console"
            property: Identifier[27,30] name="log"
          arguments: Literal[31,37] value="made" raw="\"made\""
      body[1]: ReturnStatement[41,50]
        argument: Literal[48,49] value=4 raw="4"
  body[1]: FunctionDeclaration[53,84]
    id: Identifier[62,66] name="same"
    params: Identifier[67,68] name="x"
    body: BlockStatement[70,84]
      body: ReturnStatement[73,82]
        argument: Identifier[80,81] name="x"
  body[2]: VariableDeclaration[85,95] kind="var"
    declarations: VariableDeclarator[89,94]
      id: Identifier[89,94] name="value"
  body[3]: ExpressionStatement[96,111]
    expression: AssignmentExpression[96,110] operator="="
      left: Identifier[96,101] name="value"
      right: CallExpression[104,110]
        callee: Identifier[104,108] name="make"
  body[4]: ExpressionStatement[112,137]
    expression: CallExpression[112,136]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments: CallExpression[124,135]
        callee: Identifier[124,128] name="same"
        arguments: Identifier[129,134] name="value"
  body[5]: FunctionDeclaration[138,173]
    id: Identifier[147,152] name="first"
    params[0]: Identifier[153,154] name="x"
    params[1]: Identifier[156,157] name="y"
    body: BlockStatement[159,173]
      body: ReturnStatement[162,171]
        argument: Identifier[169,170] name="x"
  body[6]: VariableDeclaration[174,193] kind="var"
    declarations: VariableDeclarator[178,192]
      id: Identifier[178,183] name="other"
      init: CallExpression[186,192]
        callee: Identifier[186,190] name="make"
  body[7]: ExpressionStatement[194,240]
    expression: CallExpression[194,239]
      callee: MemberExpression[194,205]
        object: Identifier[194,201] name="console"
        property: Identifier[202,205] name="log"
      arguments[0]: CallExpression[206,221]
        callee: Identifier[206,211] name="first"
        arguments[0]: Identifier[212,217] name="other"
        arguments[1]: Literal[219,220] value=1 raw="1"
      arguments[1]: CallExpression[223,238]
        callee: Identifier[223,228] name="first"
        arguments[0]: Identifier[229,234] name="other"
        arguments[1]: Literal[236,237] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function make() {
  console.log("made");
  return 4;
}
function same(x) {
  return x;
}
var value;
value = make();
console.log(same(value));
function first(x, y) {
  return x;
}
var other = make();
console.log(first(other, 1), first(other, 2));
```

## prints {"mode":"minify"}: code

```
function make(){console.log("made");return 4}function same(x){return x}var value;value=make();console.log(same(value));function first(x,y){return x}var other=make();console.log(first(other,1),first(other,2));
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function make(){return console.log("made"),4}var value=make();console.log(value);var other=make();console.log(other,other);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function make(){return console.log("made"),4}function same(x){return x}var value=make();console.log(same(value));function first(x,y){return x}var other=make();console.log(first(other),first(other));
```

## prints {"mode":"copy"}: code

```
function make() {
	console.log("made");
	return 4;
}
function same(x) {
	return x;
}
var value;
value = make();
console.log(same(value));
function first(x, y) {
	return x;
}
var other = make();
console.log(first(other, 1), first(other, 2));

```
