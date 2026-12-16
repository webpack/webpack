## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] return[24,30] typeof[31,37] name[38,43] ;[43,44] }[45,46] name[47,54] .[54,55] name[55,58] ([58,59] name[59,63] ([63,64] void[64,68] num[69,70] )[70,71] )[71,72] ;[72,73] function[74,82] name[83,92] ([92,93] )[93,94] {[95,96] var[98,101] name[102,107] =[108,109] void[110,114] num[115,116] ;[116,117] return[119,125] typeof[126,132] name[133,138] ;[138,139] }[140,141] function[142,150] name[151,161] ([161,162] )[162,163] {[164,165] var[167,170] name[171,177] =[178,179] ([180,181] function[181,189] ([190,191] )[191,192] {[193,194] }[194,195] )[195,196] ([196,197] )[197,198] ;[198,199] return[201,207] typeof[208,214] name[215,221] ;[221,222] }[223,224] function[225,233] name[234,240] ([240,241] )[241,242] {[243,244] name[246,253] .[253,254] name[254,257] ([257,258] string[258,266|259,265]="effect" )[266,267] ;[267,268] }[269,270] function[271,279] name[280,290] ([290,291] )[291,292] {[293,294] var[296,299] name[300,306] =[307,308] void[309,313] name[314,320] ([320,321] )[321,322] ;[322,323] return[325,331] typeof[332,338] name[339,345] ;[345,346] }[347,348] name[349,356] .[356,357] name[357,360] ([360,361] name[361,370] ([370,371] )[371,372] ,[372,373] name[374,384] ([384,385] )[385,386] ,[386,387] name[388,398] ([398,399] )[399,400] )[400,401] ;[401,402] end=403
```

## parses: tree

```
Program[0,403] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,13] name="kind"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,46]
      body: ReturnStatement[24,44]
        argument: UnaryExpression[31,43] prefix operator="typeof"
          argument: Identifier[38,43] name="value"
  body[1]: ExpressionStatement[47,73]
    expression: CallExpression[47,72]
      callee: MemberExpression[47,58]
        object: Identifier[47,54] name="console"
        property: Identifier[55,58] name="log"
      arguments: CallExpression[59,71]
        callee: Identifier[59,63] name="kind"
        arguments: UnaryExpression[64,70] prefix operator="void"
          argument: Literal[69,70] value=0 raw="0"
  body[2]: FunctionDeclaration[74,141]
    id: Identifier[83,92] name="unsetKind"
    body: BlockStatement[95,141]
      body[0]: VariableDeclaration[98,117] kind="var"
        declarations: VariableDeclarator[102,116]
          id: Identifier[102,107] name="unset"
          init: UnaryExpression[110,116] prefix operator="void"
            argument: Literal[115,116] value=0 raw="0"
      body[1]: ReturnStatement[119,139]
        argument: UnaryExpression[126,138] prefix operator="typeof"
          argument: Identifier[133,138] name="unset"
  body[3]: FunctionDeclaration[142,224]
    id: Identifier[151,161] name="calledKind"
    body: BlockStatement[164,224]
      body[0]: VariableDeclaration[167,199] kind="var"
        declarations: VariableDeclarator[171,198]
          id: Identifier[171,177] name="called"
          init: CallExpression[180,198]
            callee: FunctionExpression[181,195]
              body: BlockStatement[193,195]
      body[1]: ReturnStatement[201,222]
        argument: UnaryExpression[208,221] prefix operator="typeof"
          argument: Identifier[215,221] name="called"
  body[4]: FunctionDeclaration[225,270]
    id: Identifier[234,240] name="effect"
    body: BlockStatement[243,270]
      body: ExpressionStatement[246,268]
        expression: CallExpression[246,267]
          callee: MemberExpression[246,257]
            object: Identifier[246,253] name="console"
            property: Identifier[254,257] name="log"
          arguments: Literal[258,266] value="effect" raw="\"effect\""
  body[5]: FunctionDeclaration[271,348]
    id: Identifier[280,290] name="voidedKind"
    body: BlockStatement[293,348]
      body[0]: VariableDeclaration[296,323] kind="var"
        declarations: VariableDeclarator[300,322]
          id: Identifier[300,306] name="voided"
          init: UnaryExpression[309,322] prefix operator="void"
            argument: CallExpression[314,322]
              callee: Identifier[314,320] name="effect"
      body[1]: ReturnStatement[325,346]
        argument: UnaryExpression[332,345] prefix operator="typeof"
          argument: Identifier[339,345] name="voided"
  body[6]: ExpressionStatement[349,402]
    expression: CallExpression[349,401]
      callee: MemberExpression[349,360]
        object: Identifier[349,356] name="console"
        property: Identifier[357,360] name="log"
      arguments[0]: CallExpression[361,372]
        callee: Identifier[361,370] name="unsetKind"
      arguments[1]: CallExpression[374,386]
        callee: Identifier[374,384] name="calledKind"
      arguments[2]: CallExpression[388,400]
        callee: Identifier[388,398] name="voidedKind"
```

## prints {"mode":"beautify"}: code

```
function kind(value) {
  return typeof value;
}
console.log(kind(void 0));
function unsetKind() {
  var unset = void 0;
  return typeof unset;
}
function calledKind() {
  var called = function () {}();
  return typeof called;
}
function effect() {
  console.log("effect");
}
function voidedKind() {
  var voided = void effect();
  return typeof voided;
}
console.log(unsetKind(), calledKind(), voidedKind());
```

## prints {"mode":"minify"}: code

```
function kind(value){return typeof value}console.log(kind(void 0));function unsetKind(){var unset=void 0;return typeof unset}function calledKind(){var called=function(){}();return typeof called}function effect(){console.log("effect")}function voidedKind(){var voided=void effect();return typeof voided}console.log(unsetKind(),calledKind(),voidedKind());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("undefined"),console.log("undefined","undefined",typeof void function(){console.log("effect")}());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function kind(value){return typeof value}console.log(kind(void 0));function unsetKind(){return"undefined"}function calledKind(){return"undefined"}function effect(){console.log("effect")}function voidedKind(){return typeof void effect()}console.log(unsetKind(),calledKind(),voidedKind());
```

## prints {"mode":"copy"}: code

```
function kind(value) {
	return typeof value;
}
console.log(kind(void 0));
function unsetKind() {
	var unset = void 0;
	return typeof unset;
}
function calledKind() {
	var called = (function () {})();
	return typeof called;
}
function effect() {
	console.log("effect");
}
function voidedKind() {
	var voided = void effect();
	return typeof voided;
}
console.log(unsetKind(), calledKind(), voidedKind());

```
