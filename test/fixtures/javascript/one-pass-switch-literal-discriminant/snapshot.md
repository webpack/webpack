## tokenizes: tokens

```
comment[0,83|2,83|0,2]// var[84,87] name[88,92] =[93,94] [[95,96] ][96,97] ;[97,98] function[99,107] name[108,111] ([111,112] name[112,117] )[117,118] {[119,120] name[122,126] .[126,127] name[127,131] ([131,132] name[132,137] )[137,138] ;[138,139] return[141,147] name[148,153] ;[153,154] }[155,156] var[157,160] name[161,162] =[163,164] name[165,168] ;[168,169] switch[170,176] ([177,178] function[178,186] ([187,188] )[188,189] {[190,191] return[192,198] num[199,200] ;[200,201] }[202,203] )[203,204] {[205,206] case[208,212] name[213,214] :[214,215] name[218,225] .[225,226] name[226,229] ([229,230] string[230,245|231,244]="FAIL function" )[245,246] ;[246,247] }[248,249] switch[250,256] ([257,258] {[258,259] }[259,260] )[260,261] {[262,263] case[265,269] name[270,273] ([273,274] string[274,282|275,281]="object" )[282,283] :[283,284] name[287,294] .[294,295] name[295,298] ([298,299] string[299,312|300,311]="FAIL object" )[312,313] ;[313,314] }[315,316] switch[317,323] ([324,325] [[325,326] ][326,327] )[327,328] {[329,330] case[332,336] name[337,340] ([340,341] string[341,348|342,347]="array" )[348,349] :[349,350] name[353,360] .[360,361] name[361,364] ([364,365] string[365,377|366,376]="FAIL array" )[377,378] ;[378,379] break[382,387] ;[387,388] }[389,390] switch[391,397] ([398,399] class[399,404] {[405,406] }[406,407] )[407,408] {[409,410] case[412,416] name[417,420] ([420,421] string[421,428|422,427]="class" )[428,429] :[429,430] for[433,436] ([437,438] ;[438,439] name[440,443] ([443,444] string[444,451|445,450]="never" )[451,452] ;[452,453] )[454,455] {[456,457] }[457,458] }[459,460] name[461,468] .[468,469] name[469,472] ([472,473] name[473,477] .[477,478] name[478,482] ([482,483] )[483,484] )[484,485] ;[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: VariableDeclaration[84,98] kind="var"
    declarations: VariableDeclarator[88,97]
      id: Identifier[88,92] name="seen"
      init: ArrayExpression[95,97]
  body[1]: FunctionDeclaration[99,156]
    id: Identifier[108,111] name="log"
    params: Identifier[112,117] name="value"
    body: BlockStatement[119,156]
      body[0]: ExpressionStatement[122,139]
        expression: CallExpression[122,138]
          callee: MemberExpression[122,131]
            object: Identifier[122,126] name="seen"
            property: Identifier[127,131] name="push"
          arguments: Identifier[132,137] name="value"
      body[1]: ReturnStatement[141,154]
        argument: Identifier[148,153] name="value"
  body[2]: VariableDeclaration[157,169] kind="var"
    declarations: VariableDeclarator[161,168]
      id: Identifier[161,162] name="b"
      init: Identifier[165,168] name="log"
  body[3]: SwitchStatement[170,249]
    discriminant: FunctionExpression[178,203]
      body: BlockStatement[190,203]
        body: ReturnStatement[192,201]
          argument: Literal[199,200] value=1 raw="1"
    cases: SwitchCase[208,247]
      test: Identifier[213,214] name="b"
      consequent: ExpressionStatement[218,247]
        expression: CallExpression[218,246]
          callee: MemberExpression[218,229]
            object: Identifier[218,225] name="console"
            property: Identifier[226,229] name="log"
          arguments: Literal[230,245] value="FAIL function" raw="\"FAIL function\""
  body[4]: SwitchStatement[250,316]
    discriminant: ObjectExpression[258,260]
    cases: SwitchCase[265,314]
      test: CallExpression[270,283]
        callee: Identifier[270,273] name="log"
        arguments: Literal[274,282] value="object" raw="\"object\""
      consequent: ExpressionStatement[287,314]
        expression: CallExpression[287,313]
          callee: MemberExpression[287,298]
            object: Identifier[287,294] name="console"
            property: Identifier[295,298] name="log"
          arguments: Literal[299,312] value="FAIL object" raw="\"FAIL object\""
  body[5]: SwitchStatement[317,390]
    discriminant: ArrayExpression[325,327]
    cases: SwitchCase[332,388]
      test: CallExpression[337,349]
        callee: Identifier[337,340] name="log"
        arguments: Literal[341,348] value="array" raw="\"array\""
      consequent[0]: ExpressionStatement[353,379]
        expression: CallExpression[353,378]
          callee: MemberExpression[353,364]
            object: Identifier[353,360] name="console"
            property: Identifier[361,364] name="log"
          arguments: Literal[365,377] value="FAIL array" raw="\"FAIL array\""
      consequent[1]: BreakStatement[382,388]
  body[6]: SwitchStatement[391,460]
    discriminant: ClassExpression[399,407]
      body: ClassBody[405,407]
    cases: SwitchCase[412,458]
      test: CallExpression[417,429]
        callee: Identifier[417,420] name="log"
        arguments: Literal[421,428] value="class" raw="\"class\""
      consequent: ForStatement[433,458]
        test: CallExpression[440,452]
          callee: Identifier[440,443] name="log"
          arguments: Literal[444,451] value="never" raw="\"never\""
        body: BlockStatement[456,458]
  body[7]: ExpressionStatement[461,486]
    expression: CallExpression[461,485]
      callee: MemberExpression[461,472]
        object: Identifier[461,468] name="console"
        property: Identifier[469,472] name="log"
      arguments: CallExpression[473,484]
        callee: MemberExpression[473,482]
          object: Identifier[473,477] name="seen"
          property: Identifier[478,482] name="join"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function log(value) {
  seen.push(value);
  return value;
}
var b = log;
switch (
  function () {
    return 1;
  }
) {
  case b:
    console.log("FAIL function");
}
switch ({}) {
  case log("object"):
    console.log("FAIL object");
}
switch ([]) {
  case log("array"):
    console.log("FAIL array");
    break;
}
switch (class {}) {
  case log("class"):
    for (;log("never");) {}
}
console.log(seen.join());
```

## prints {"mode":"minify"}: code

```
var seen=[];function log(value){seen.push(value);return value}var b=log;switch(function(){return 1}){case b:console.log("FAIL function")}switch({}){case log("object"):console.log("FAIL object")}switch([]){case log("array"):console.log("FAIL array");break}switch(class{}){case log("class"):for(;log("never");){}}console.log(seen.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var seen=[];function log(value){return seen.push(value),value}(function(){return 1})===log&&console.log("FAIL function"),{}===log("object")&&console.log("FAIL object"),[]===log("array")&&console.log("FAIL array");if(class{}===log("class"))for(;log("never"););console.log(seen.join());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function log(value){return seen.push(value),value}var b=log;(function(){return 1})===b&&console.log("FAIL function"),{}===log("object")&&console.log("FAIL object"),[]===log("array")&&console.log("FAIL array");if(class{}===log("class"))for(;log("never"););console.log(seen.join());
```

## prints {"mode":"copy"}: code

```
// A `switch` on a function, class, object or array written there tests as an `if`.
var seen = [];
function log(value) {
	seen.push(value);
	return value;
}
var b = log;
switch (function () { return 1; }) {
	case b:
		console.log("FAIL function");
}
switch ({}) {
	case log("object"):
		console.log("FAIL object");
}
switch ([]) {
	case log("array"):
		console.log("FAIL array");
		break;
}
switch (class {}) {
	case log("class"):
		for (; log("never"); ) {}
}
console.log(seen.join());

```
