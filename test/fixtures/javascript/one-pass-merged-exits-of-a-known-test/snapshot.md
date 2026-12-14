## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] function[8,16] ([17,18] name[18,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] string[36,39|37,38]="f" ,[39,40] name[41,42] )[42,43] ;[43,44] }[45,46] ;[46,47] ([48,49] function[49,57] ([58,59] name[59,60] )[60,61] {[62,63] var[65,68] name[69,70] =[71,72] false[73,78] ;[78,79] if[81,83] ([84,85] !/~[85,86] name[86,87] )[87,88] return[89,95] ;[95,96] if[98,100] ([101,102] !/~[102,103] name[103,104] )[104,105] return[106,112] ;[112,113] name[115,116] ([116,117] num[117,118] )[118,119] ;[119,120] }[121,122] )[122,123] ([123,124] name[124,128] .[128,129] name[129,135] ([135,136] )[136,137] </>/<=/>=[138,139] num[140,141] )[141,142] ;[142,143] ([144,145] function[145,153] ([154,155] name[155,156] ,[156,157] name[158,159] )[159,160] {[161,162] if[164,166] ([167,168] !/~[168,169] name[169,170] )[170,171] return[172,178] ;[178,179] if[181,183] ([184,185] !/~[185,186] ([186,187] name[187,188] &&[189,191] false[192,197] )[197,198] )[198,199] return[200,206] ;[206,207] name[209,210] ([210,211] num[211,212] )[212,213] ;[213,214] }[215,216] )[216,217] ([217,218] name[218,222] .[222,223] name[223,229] ([229,230] )[230,231] </>/<=/>=[232,233] num[234,235] ,[235,236] num[237,238] )[238,239] ;[239,240] name[241,248] .[248,249] name[249,252] ([252,253] string[253,258|254,257]="end" )[258,259] ;[259,260] end=261
```

## parses: tree

```
Program[0,261] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations: VariableDeclarator[4,46]
      id: Identifier[4,5] name="f"
      init: FunctionExpression[8,46]
        params: Identifier[18,19] name="v"
        body: BlockStatement[21,46]
          body: ExpressionStatement[24,44]
            expression: CallExpression[24,43]
              callee: MemberExpression[24,35]
                object: Identifier[24,31] name="console"
                property: Identifier[32,35] name="log"
              arguments[0]: Literal[36,39] value="f" raw="\"f\""
              arguments[1]: Identifier[41,42] name="v"
  body[1]: ExpressionStatement[48,143]
    expression: CallExpression[48,142]
      callee: FunctionExpression[49,122]
        params: Identifier[59,60] name="a"
        body: BlockStatement[62,122]
          body[0]: VariableDeclaration[65,79] kind="var"
            declarations: VariableDeclarator[69,78]
              id: Identifier[69,70] name="F"
              init: Literal[73,78] value=false raw="false"
          body[1]: IfStatement[81,96]
            test: UnaryExpression[85,87] prefix operator="!"
              argument: Identifier[86,87] name="a"
            consequent: ReturnStatement[89,96]
          body[2]: IfStatement[98,113]
            test: UnaryExpression[102,104] prefix operator="!"
              argument: Identifier[103,104] name="F"
            consequent: ReturnStatement[106,113]
          body[3]: ExpressionStatement[115,120]
            expression: CallExpression[115,119]
              callee: Identifier[115,116] name="f"
              arguments: Literal[117,118] value=9 raw="9"
      arguments: BinaryExpression[124,141] operator="<"
        left: CallExpression[124,137]
          callee: MemberExpression[124,135]
            object: Identifier[124,128] name="Math"
            property: Identifier[129,135] name="random"
        right: Literal[140,141] value=2 raw="2"
  body[2]: ExpressionStatement[144,240]
    expression: CallExpression[144,239]
      callee: FunctionExpression[145,216]
        params[0]: Identifier[155,156] name="a"
        params[1]: Identifier[158,159] name="b"
        body: BlockStatement[161,216]
          body[0]: IfStatement[164,179]
            test: UnaryExpression[168,170] prefix operator="!"
              argument: Identifier[169,170] name="a"
            consequent: ReturnStatement[172,179]
          body[1]: IfStatement[181,207]
            test: UnaryExpression[185,198] prefix operator="!"
              argument: LogicalExpression[187,197] operator="&&"
                left: Identifier[187,188] name="b"
                right: Literal[192,197] value=false raw="false"
            consequent: ReturnStatement[200,207]
          body[2]: ExpressionStatement[209,214]
            expression: CallExpression[209,213]
              callee: Identifier[209,210] name="f"
              arguments: Literal[211,212] value=8 raw="8"
      arguments[0]: BinaryExpression[218,235] operator="<"
        left: CallExpression[218,231]
          callee: MemberExpression[218,229]
            object: Identifier[218,222] name="Math"
            property: Identifier[223,229] name="random"
        right: Literal[234,235] value=2 raw="2"
      arguments[1]: Literal[237,238] value=1 raw="1"
  body[3]: ExpressionStatement[241,260]
    expression: CallExpression[241,259]
      callee: MemberExpression[241,252]
        object: Identifier[241,248] name="console"
        property: Identifier[249,252] name="log"
      arguments: Literal[253,258] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
var f =
  function(v) {
    console.log("f", v);
  };
(
  function(a) {
    var F = false;
    if (!a) return;
    if (!F) return;
    f(9);
  }
)(Math.random() < 2);
(
  function(a, b) {
    if (!a) return;
    if (!(b && false)) return;
    f(8);
  }
)(Math.random() < 2, 1);
console.log("end");
```

## prints {"mode":"minify"}: code

```
var f=function(v){console.log("f",v)};(function(a){var F=false;if(!a)return;if(!F)return;f(9)})(Math.random()<2);(function(a,b){if(!a)return;if(!(b&&false))return;f(8)})(Math.random()<2,1);console.log("end");
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var f=function(n){console.log("f",n)};[Math.random()<2],[Math.random()<2],console.log("end");
```

## prints {"mode":"copy"}: code

```
var f = function (v) {
	console.log("f", v);
};
(function (a) {
	var F = false;
	if (!a) return;
	if (!F) return;
	f(9);
})(Math.random() < 2);
(function (a, b) {
	if (!a) return;
	if (!(b && false)) return;
	f(8);
})(Math.random() < 2, 1);
console.log("end");

```
