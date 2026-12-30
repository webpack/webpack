## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] this[13,17] .[17,18] name[18,19] =[19,20] num[20,21] }[21,22] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] name[35,42] .[42,43] name[43,46] ([46,47] string[47,50|48,49]="x" )[50,51] ;[51,52] return[52,58] name[59,60] }[60,61] function[61,69] *[69,70] name[70,71] ([71,72] )[72,73] {[73,74] var[74,77] name[78,79] =[79,80] name[80,85] name[86,87] ([87,88] )[88,89] ;[89,90] return[90,96] new[97,100] name[101,102] }[102,103] function[103,111] name[112,113] ([113,114] )[114,115] {[115,116] var[116,119] name[120,121] =[121,122] name[122,123] ([123,124] )[124,125] ;[125,126] return[126,132] new[133,136] name[137,138] ([138,139] num[139,140] )[140,141] .[141,142] name[142,143] }[143,144] function[144,152] name[153,154] ([154,155] )[155,156] {[156,157] var[157,160] name[161,162] =[162,163] name[163,164] ([164,165] )[165,166] ;[166,167] return[167,173] new[174,177] name[178,179] .[179,180] name[180,189] .[189,190] name[190,201] }[201,202] function[202,210] name[211,212] ([212,213] )[213,214] {[214,215] var[215,218] name[219,220] =[220,221] name[221,222] ;[222,223] return[223,229] new[230,233] name[234,235] ([235,236] name[236,237] ([237,238] )[238,239] ,[239,240] name[240,241] )[241,242] }[242,243] var[243,246] name[247,249] =[249,250] name[250,251] ([251,252] )[252,253] ;[253,254] name[254,256] .[256,257] name[257,261] ([261,262] )[262,263] ;[263,264] name[264,271] .[271,272] name[272,275] ([275,276] name[276,278] .[278,279] name[279,283] ([283,284] name[284,285] )[285,286] .[286,287] name[287,292] .[292,293] name[293,294] ,[294,295] name[295,296] ([296,297] )[297,298] ,[298,299] name[299,300] ([300,301] )[301,302] .[302,303] name[303,304] ,[304,305] name[305,306] ([306,307] )[307,308] .[308,309] name[309,310] )[310,311] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: FunctionDeclaration[0,22]
    id: Identifier[9,10] name="C"
    body: BlockStatement[12,22]
      body: ExpressionStatement[13,21]
        expression: AssignmentExpression[13,21] operator="="
          left: MemberExpression[13,19]
            object: ThisExpression[13,17]
            property: Identifier[18,19] name="v"
          right: Literal[20,21] value=1 raw="1"
  body[1]: FunctionDeclaration[22,61]
    id: Identifier[31,32] name="x"
    body: BlockStatement[34,61]
      body[0]: ExpressionStatement[35,52]
        expression: CallExpression[35,51]
          callee: MemberExpression[35,46]
            object: Identifier[35,42] name="console"
            property: Identifier[43,46] name="log"
          arguments: Literal[47,50] value="x" raw="\"x\""
      body[1]: ReturnStatement[52,60]
        argument: Identifier[59,60] name="C"
  body[2]: FunctionDeclaration[61,103] generator
    id: Identifier[70,71] name="y"
    body: BlockStatement[73,103]
      body[0]: VariableDeclaration[74,90] kind="var"
        declarations: VariableDeclarator[78,89]
          id: Identifier[78,79] name="t"
          init: YieldExpression[80,89]
            argument: CallExpression[86,89]
              callee: Identifier[86,87] name="x"
      body[1]: ReturnStatement[90,102]
        argument: NewExpression[97,102]
          callee: Identifier[101,102] name="t"
  body[3]: FunctionDeclaration[103,144]
    id: Identifier[112,113] name="g"
    body: BlockStatement[115,144]
      body[0]: VariableDeclaration[116,126] kind="var"
        declarations: VariableDeclarator[120,125]
          id: Identifier[120,121] name="t"
          init: CallExpression[122,125]
            callee: Identifier[122,123] name="x"
      body[1]: ReturnStatement[126,143]
        argument: MemberExpression[133,143]
          object: NewExpression[133,141]
            callee: Identifier[137,138] name="t"
            arguments: Literal[139,140] value=1 raw="1"
          property: Identifier[142,143] name="v"
  body[4]: FunctionDeclaration[144,202]
    id: Identifier[153,154] name="h"
    body: BlockStatement[156,202]
      body[0]: VariableDeclaration[157,167] kind="var"
        declarations: VariableDeclarator[161,166]
          id: Identifier[161,162] name="t"
          init: CallExpression[163,166]
            callee: Identifier[163,164] name="x"
      body[1]: ReturnStatement[167,201]
        argument: NewExpression[174,201]
          callee: MemberExpression[178,201]
            object: MemberExpression[178,189]
              object: Identifier[178,179] name="t"
              property: Identifier[180,189] name="prototype"
            property: Identifier[190,201] name="constructor"
  body[5]: FunctionDeclaration[202,243]
    id: Identifier[211,212] name="k"
    body: BlockStatement[214,243]
      body[0]: VariableDeclaration[215,223] kind="var"
        declarations: VariableDeclarator[219,222]
          id: Identifier[219,220] name="t"
          init: Identifier[221,222] name="C"
      body[1]: ReturnStatement[223,242]
        argument: NewExpression[230,242]
          callee: Identifier[234,235] name="C"
          arguments[0]: CallExpression[236,239]
            callee: Identifier[236,237] name="x"
          arguments[1]: Identifier[240,241] name="t"
  body[6]: VariableDeclaration[243,254] kind="var"
    declarations: VariableDeclarator[247,253]
      id: Identifier[247,249] name="it"
      init: CallExpression[250,253]
        callee: Identifier[250,251] name="y"
  body[7]: ExpressionStatement[254,264]
    expression: CallExpression[254,263]
      callee: MemberExpression[254,261]
        object: Identifier[254,256] name="it"
        property: Identifier[257,261] name="next"
  body[8]: ExpressionStatement[264,311]
    expression: CallExpression[264,311]
      callee: MemberExpression[264,275]
        object: Identifier[264,271] name="console"
        property: Identifier[272,275] name="log"
      arguments[0]: MemberExpression[276,294]
        object: MemberExpression[276,292]
          object: CallExpression[276,286]
            callee: MemberExpression[276,283]
              object: Identifier[276,278] name="it"
              property: Identifier[279,283] name="next"
            arguments: Identifier[284,285] name="C"
          property: Identifier[287,292] name="value"
        property: Identifier[293,294] name="v"
      arguments[1]: CallExpression[295,298]
        callee: Identifier[295,296] name="g"
      arguments[2]: MemberExpression[299,304]
        object: CallExpression[299,302]
          callee: Identifier[299,300] name="h"
        property: Identifier[303,304] name="v"
      arguments[3]: MemberExpression[305,310]
        object: CallExpression[305,308]
          callee: Identifier[305,306] name="k"
        property: Identifier[309,310] name="v"
```

## prints {"mode":"beautify"}: code

```
function C() {
  this.v = 1;
}
function x() {
  console.log("x");
  return C;
}
function* y() {
  var t = yield x();
  return new t();
}
function g() {
  var t = x();
  return new t(1).v;
}
function h() {
  var t = x();
  return new t.prototype.constructor();
}
function k() {
  var t = C;
  return new C(x(), t);
}
var it = y();
it.next();
console.log(it.next(C).value.v, g(), h().v, k().v);
```

## prints {"mode":"minify"}: code

```
function C(){this.v=1}function x(){console.log("x");return C}function*y(){var t=yield x();return new t}function g(){var t=x();return new t(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next();console.log(it.next(C).value.v,g(),h().v,k().v);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function C(){this.v=1}function x(){return console.log("x"),C}function*y(){return new(yield x())}function g(){return new(x())(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next(),console.log(it.next(C).value.v,g(),h().v,k().v);
```

## prints {"mode":"copy"}: code

```
function C(){this.v=1}function x(){console.log("x");return C}function*y(){var t=yield x();return new t}function g(){var t=x();return new t(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next();console.log(it.next(C).value.v,g(),h().v,k().v)
```
