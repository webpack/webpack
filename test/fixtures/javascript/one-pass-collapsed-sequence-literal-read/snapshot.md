## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] var[19,22] name[23,28] =[29,30] ([31,32] num[32,33] ,[33,34] string[35,38|36,37]="s" )[38,39] ;[39,40] return[42,48] name[49,54] .[54,55] name[55,61] ;[61,62] }[63,64] function[65,73] name[74,80] ([80,81] )[81,82] {[83,84] var[86,89] name[90,95] =[96,97] ([98,99] name[99,106] .[106,107] name[107,110] ([110,111] string[111,117|112,116]="runs" )[117,118] ,[118,119] string[120,123|121,122]="s" )[123,124] ;[124,125] return[127,133] name[134,139] .[139,140] name[140,146] ;[146,147] }[148,149] name[150,157] .[157,158] name[158,161] ([161,162] name[162,166] ([166,167] )[167,168] ,[168,169] name[170,176] ([176,177] )[177,178] )[178,179] ;[179,180] end=181
```

## parses: tree

```
Program[0,181] sourceType="module"
  body[0]: FunctionDeclaration[0,64]
    id: Identifier[9,13] name="pure"
    body: BlockStatement[16,64]
      body[0]: VariableDeclaration[19,40] kind="var"
        declarations: VariableDeclarator[23,39]
          id: Identifier[23,28] name="value"
          init: SequenceExpression[32,38]
            expressions[0]: Literal[32,33] value=0 raw="0"
            expressions[1]: Literal[35,38] value="s" raw="\"s\""
      body[1]: ReturnStatement[42,62]
        argument: MemberExpression[49,61]
          object: Identifier[49,54] name="value"
          property: Identifier[55,61] name="length"
  body[1]: FunctionDeclaration[65,149]
    id: Identifier[74,80] name="effect"
    body: BlockStatement[83,149]
      body[0]: VariableDeclaration[86,125] kind="var"
        declarations: VariableDeclarator[90,124]
          id: Identifier[90,95] name="value"
          init: SequenceExpression[99,123]
            expressions[0]: CallExpression[99,118]
              callee: MemberExpression[99,110]
                object: Identifier[99,106] name="console"
                property: Identifier[107,110] name="log"
              arguments: Literal[111,117] value="runs" raw="\"runs\""
            expressions[1]: Literal[120,123] value="s" raw="\"s\""
      body[1]: ReturnStatement[127,147]
        argument: MemberExpression[134,146]
          object: Identifier[134,139] name="value"
          property: Identifier[140,146] name="length"
  body[2]: ExpressionStatement[150,180]
    expression: CallExpression[150,179]
      callee: MemberExpression[150,161]
        object: Identifier[150,157] name="console"
        property: Identifier[158,161] name="log"
      arguments[0]: CallExpression[162,168]
        callee: Identifier[162,166] name="pure"
      arguments[1]: CallExpression[170,178]
        callee: Identifier[170,176] name="effect"
```

## prints {"mode":"beautify"}: code

```
function pure() {
  var value = (0, "s");
  return value.length;
}
function effect() {
  var value = (console.log("runs"), "s");
  return value.length;
}
console.log(pure(), effect());
```

## prints {"mode":"minify"}: code

```
function pure(){var value=(0,"s");return value.length}function effect(){var value=(console.log("runs"),"s");return value.length}console.log(pure(),effect());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function pure(){return 1}function effect(){return(console.log("runs"),"s").length}console.log(pure(),effect());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function pure(){return 1}function effect(){return(console.log("runs"),"s").length}console.log(pure(),effect());
```

## prints {"mode":"copy"}: code

```
function pure() {
	var value = (0, "s");
	return value.length;
}
function effect() {
	var value = (console.log("runs"), "s");
	return value.length;
}
console.log(pure(), effect());

```
