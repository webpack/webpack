## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] typeof[34,40] name[41,46] ==/!=/===/!==[47,50] string[51,61|52,60]="function" ?[62,63] name[64,69] ([69,70] )[70,71] :[72,73] name[74,79] )[79,80] ;[80,81] }[82,83] const[84,89] name[90,96] =[97,98] string[99,104|100,103]="aaa" ;[104,105] name[106,108] ([108,109] name[109,115] )[115,116] ;[116,117] name[118,120] ([120,121] name[121,127] )[127,128] ;[128,129] name[130,132] ([132,133] name[133,139] )[139,140] ;[140,141] name[142,144] ([144,145] name[145,151] )[151,152] ;[152,153] name[154,156] ([156,157] string[157,166|158,165]="literal" )[166,167] ;[167,168] name[169,171] ([171,172] string[172,181|173,180]="literal" )[181,182] ;[182,183] name[184,186] ([186,187] function[187,195] ([196,197] )[197,198] {[199,200] return[201,207] num[208,209] ;[209,210] }[211,212] )[212,213] ;[213,214] name[215,217] ([217,218] function[218,226] ([227,228] )[228,229] {[230,231] return[232,238] num[239,240] ;[240,241] }[242,243] )[243,244] ;[244,245] end=246
```

## parses: tree

```
Program[0,246] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,11] name="id"
    params: Identifier[12,17] name="value"
    body: BlockStatement[19,83]
      body: ExpressionStatement[22,81]
        expression: CallExpression[22,80]
          callee: MemberExpression[22,33]
            object: Identifier[22,29] name="console"
            property: Identifier[30,33] name="log"
          arguments: ConditionalExpression[34,79]
            test: BinaryExpression[34,61] operator="==="
              left: UnaryExpression[34,46] prefix operator="typeof"
                argument: Identifier[41,46] name="value"
              right: Literal[51,61] value="function" raw="\"function\""
            consequent: CallExpression[64,71]
              callee: Identifier[64,69] name="value"
            alternate: Identifier[74,79] name="value"
  body[1]: VariableDeclaration[84,105] kind="const"
    declarations: VariableDeclarator[90,104]
      id: Identifier[90,96] name="string"
      init: Literal[99,104] value="aaa" raw="\"aaa\""
  body[2]: ExpressionStatement[106,117]
    expression: CallExpression[106,116]
      callee: Identifier[106,108] name="id"
      arguments: Identifier[109,115] name="string"
  body[3]: ExpressionStatement[118,129]
    expression: CallExpression[118,128]
      callee: Identifier[118,120] name="id"
      arguments: Identifier[121,127] name="string"
  body[4]: ExpressionStatement[130,141]
    expression: CallExpression[130,140]
      callee: Identifier[130,132] name="id"
      arguments: Identifier[133,139] name="string"
  body[5]: ExpressionStatement[142,153]
    expression: CallExpression[142,152]
      callee: Identifier[142,144] name="id"
      arguments: Identifier[145,151] name="string"
  body[6]: ExpressionStatement[154,168]
    expression: CallExpression[154,167]
      callee: Identifier[154,156] name="id"
      arguments: Literal[157,166] value="literal" raw="\"literal\""
  body[7]: ExpressionStatement[169,183]
    expression: CallExpression[169,182]
      callee: Identifier[169,171] name="id"
      arguments: Literal[172,181] value="literal" raw="\"literal\""
  body[8]: ExpressionStatement[184,214]
    expression: CallExpression[184,213]
      callee: Identifier[184,186] name="id"
      arguments: FunctionExpression[187,212]
        body: BlockStatement[199,212]
          body: ReturnStatement[201,210]
            argument: Literal[208,209] value=1 raw="1"
  body[9]: ExpressionStatement[215,245]
    expression: CallExpression[215,244]
      callee: Identifier[215,217] name="id"
      arguments: FunctionExpression[218,243]
        body: BlockStatement[230,243]
          body: ReturnStatement[232,241]
            argument: Literal[239,240] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function id(value) {
  console.log(typeof value === "function" ? value() : value);
}
const string = "aaa";
id(string);
id(string);
id(string);
id(string);
id("literal");
id("literal");
id(
  function() {
    return 1;
  }
);
id(
  function() {
    return 1;
  }
);
```

## prints {"mode":"minify"}: code

```
function id(value){console.log(typeof value==="function"?value():value)}const string="aaa";id(string);id(string);id(string);id(string);id("literal");id("literal");id(function(){return 1});id(function(){return 1});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function id(value){console.log("function"==typeof value?value():value)}const string="aaa";id(string);id(string);id(string);id(string),id("literal");id("literal"),id(function(){return 1}),id(function(){return 1});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function id(i){console.log("function"==typeof i?i():i)}const string="aaa";id(string);id(string);id(string);id(string),id("literal");id("literal"),id(function(){return 1}),id(function(){return 1});
```

## prints {"mode":"copy"}: code

```
function id(value) {
	console.log(typeof value === "function" ? value() : value);
}
const string = "aaa";
id(string);
id(string);
id(string);
id(string);
id("literal");
id("literal");
id(function () { return 1; });
id(function () { return 1; });

```
