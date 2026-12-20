## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,24] ([24,25] name[25,30] )[30,31] {[32,33] name[35,38] .[38,39] name[39,43] ([43,44] string[44,47|45,46]="a" +/-[48,49] name[50,55] )[55,56] ;[56,57] return[59,65] name[66,71] ;[71,72] }[73,74] function[75,83] name[84,90] ([90,91] name[91,92] ,[92,93] name[94,95] )[95,96] {[97,98] if[100,102] ([103,104] name[104,105] ([105,106] name[106,107] )[107,108] )[108,109] ;[109,110] else[112,116] if[117,119] ([120,121] name[121,122] ([122,123] name[123,124] )[124,125] )[125,126] name[127,130] .[130,131] name[131,135] ([135,136] string[136,139|137,138]="y" )[139,140] ;[140,141] }[142,143] name[144,150] ([150,151] num[151,152] ,[152,153] num[154,155] )[155,156] ;[156,157] name[158,164] ([164,165] num[165,166] ,[166,167] num[168,169] )[169,170] ;[170,171] name[172,179] .[179,180] name[180,183] ([183,184] name[184,187] .[187,188] name[188,192] ([192,193] )[193,194] )[194,195] ;[195,196] end=197
```

## parses: tree

```
Program[0,197] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,74]
    id: Identifier[23,24] name="a"
    params: Identifier[25,30] name="value"
    body: BlockStatement[32,74]
      body[0]: ExpressionStatement[35,57]
        expression: CallExpression[35,56]
          callee: MemberExpression[35,43]
            object: Identifier[35,38] name="log"
            property: Identifier[39,43] name="push"
          arguments: BinaryExpression[44,55] operator="+"
            left: Literal[44,47] value="a" raw="\"a\""
            right: Identifier[50,55] name="value"
      body[1]: ReturnStatement[59,72]
        argument: Identifier[66,71] name="value"
  body[2]: FunctionDeclaration[75,143]
    id: Identifier[84,90] name="elseIf"
    params[0]: Identifier[91,92] name="t"
    params[1]: Identifier[94,95] name="u"
    body: BlockStatement[97,143]
      body: IfStatement[100,141]
        test: CallExpression[104,108]
          callee: Identifier[104,105] name="a"
          arguments: Identifier[106,107] name="t"
        consequent: EmptyStatement[109,110]
        alternate: IfStatement[117,141]
          test: CallExpression[121,125]
            callee: Identifier[121,122] name="a"
            arguments: Identifier[123,124] name="u"
          consequent: ExpressionStatement[127,141]
            expression: CallExpression[127,140]
              callee: MemberExpression[127,135]
                object: Identifier[127,130] name="log"
                property: Identifier[131,135] name="push"
              arguments: Literal[136,139] value="y" raw="\"y\""
  body[3]: ExpressionStatement[144,157]
    expression: CallExpression[144,156]
      callee: Identifier[144,150] name="elseIf"
      arguments[0]: Literal[151,152] value=0 raw="0"
      arguments[1]: Literal[154,155] value=1 raw="1"
  body[4]: ExpressionStatement[158,171]
    expression: CallExpression[158,170]
      callee: Identifier[158,164] name="elseIf"
      arguments[0]: Literal[165,166] value=1 raw="1"
      arguments[1]: Literal[168,169] value=1 raw="1"
  body[5]: ExpressionStatement[172,196]
    expression: CallExpression[172,195]
      callee: MemberExpression[172,183]
        object: Identifier[172,179] name="console"
        property: Identifier[180,183] name="log"
      arguments: CallExpression[184,194]
        callee: MemberExpression[184,192]
          object: Identifier[184,187] name="log"
          property: Identifier[188,192] name="join"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function a(value) {
  log.push("a" + value);
  return value;
}
function elseIf(t, u) {
  if (a(t)) ; else if (a(u)) log.push("y");
}
elseIf(0, 1);
elseIf(1, 1);
console.log(log.join());
```

## prints {"mode":"minify"}: code

```
var log=[];function a(value){log.push("a"+value);return value}function elseIf(t,u){if(a(t));else if(a(u))log.push("y")}elseIf(0,1);elseIf(1,1);console.log(log.join());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function a(e){return log.push("a"+e),e}function elseIf(e,l){a(e)||a(l)&&log.push("y")}elseIf(0,1),elseIf(1,1),console.log(log.join());
```

## prints {"mode":"copy"}: code

```
var log = [];
function a(value) {
	log.push("a" + value);
	return value;
}
function elseIf(t, u) {
	if (a(t));
	else if (a(u)) log.push("y");
}
elseIf(0, 1);
elseIf(1, 1);
console.log(log.join());

```
