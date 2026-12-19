## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,16] )[16,17] {[18,19] name[20,27] .[27,28] name[28,31] ([31,32] typeof[32,38] name[39,44] ,[44,45] name[46,52] ([52,53] name[53,58] )[58,59] )[59,60] ;[60,61] }[62,63] function[64,72] name[73,74] ([74,75] )[75,76] {[77,78] name[79,86] .[86,87] name[87,90] ([90,91] string[91,94|92,93]="x" )[94,95] ;[95,96] return[97,103] num[104,105] ;[105,106] }[107,108] function[109,117] name[118,119] ([119,120] )[120,121] {[122,123] name[124,131] .[131,132] name[132,135] ([135,136] string[136,139|137,138]="y" )[139,140] ;[140,141] return[142,148] num[149,150] ;[150,151] }[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body[0]: FunctionDeclaration[0,63]
    id: Identifier[9,10] name="f"
    params: Identifier[11,16] name="value"
    body: BlockStatement[18,63]
      body: ExpressionStatement[20,61]
        expression: CallExpression[20,60]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments[0]: UnaryExpression[32,44] prefix operator="typeof"
            argument: Identifier[39,44] name="value"
          arguments[1]: CallExpression[46,59]
            callee: Identifier[46,52] name="String"
            arguments: Identifier[53,58] name="value"
  body[1]: FunctionDeclaration[64,108]
    id: Identifier[73,74] name="x"
    body: BlockStatement[77,108]
      body[0]: ExpressionStatement[79,96]
        expression: CallExpression[79,95]
          callee: MemberExpression[79,90]
            object: Identifier[79,86] name="console"
            property: Identifier[87,90] name="log"
          arguments: Literal[91,94] value="x" raw="\"x\""
      body[1]: ReturnStatement[97,106]
        argument: Literal[104,105] value=1 raw="1"
  body[2]: FunctionDeclaration[109,153]
    id: Identifier[118,119] name="y"
    body: BlockStatement[122,153]
      body[0]: ExpressionStatement[124,141]
        expression: CallExpression[124,140]
          callee: MemberExpression[124,135]
            object: Identifier[124,131] name="console"
            property: Identifier[132,135] name="log"
          arguments: Literal[136,139] value="y" raw="\"y\""
      body[1]: ReturnStatement[142,151]
        argument: Literal[149,150] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function f(value) {
  console.log(typeof value, String(value));
}
function x() {
  console.log("x");
  return 1;
}
function y() {
  console.log("y");
  return 2;
}
```

## prints {"mode":"minify"}: code

```
function f(value){console.log(typeof value,String(value))}function x(){console.log("x");return 1}function y(){console.log("y");return 2}
```

## prints {"mode":"copy"}: code

```
function f(value) { console.log(typeof value, String(value)); }
function x() { console.log("x"); return 1; }
function y() { console.log("y"); return 2; }

```
