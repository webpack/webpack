## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] this[13,17] .[17,18] name[18,19] =[19,20] num[20,21] }[21,22] function[22,30] name[31,32] ([32,33] )[33,34] {[34,35] return[35,41] name[42,49] .[49,50] name[50,53] ([53,54] string[54,57|55,56]="x" )[57,58] ,[58,59] name[59,60] }[60,61] function[61,69] *[69,70] name[70,71] ([71,72] )[72,73] {[73,74] return[74,80] new[81,84] ([84,85] name[85,90] name[91,92] ([92,93] )[93,94] )[94,95] }[95,96] function[96,104] name[105,106] ([106,107] )[107,108] {[108,109] return[109,115] new[116,119] ([119,120] name[120,121] ([121,122] )[122,123] )[123,124] ([124,125] num[125,126] )[126,127] .[127,128] name[128,129] }[129,130] function[130,138] name[139,140] ([140,141] )[141,142] {[142,143] var[143,146] name[147,148] =[148,149] name[149,150] ([150,151] )[151,152] ;[152,153] return[153,159] new[160,163] name[164,165] .[165,166] name[166,175] .[175,176] name[176,187] }[187,188] function[188,196] name[197,198] ([198,199] )[199,200] {[200,201] var[201,204] name[205,206] =[206,207] name[207,208] ;[208,209] return[209,215] new[216,219] name[220,221] ([221,222] name[222,223] ([223,224] )[224,225] ,[225,226] name[226,227] )[227,228] }[228,229] var[229,232] name[233,235] =[235,236] name[236,237] ([237,238] )[238,239] ;[239,240] name[240,242] .[242,243] name[243,247] ([247,248] )[248,249] ,[249,250] name[250,257] .[257,258] name[258,261] ([261,262] name[262,264] .[264,265] name[265,269] ([269,270] name[270,271] )[271,272] .[272,273] name[273,278] .[278,279] name[279,280] ,[280,281] name[281,282] ([282,283] )[283,284] ,[284,285] name[285,286] ([286,287] )[287,288] .[288,289] name[289,290] ,[290,291] name[291,292] ([292,293] )[293,294] .[294,295] name[295,296] )[296,297] ;[297,298] end=298
```

## parses: tree

```
Program[0,298] sourceType="module"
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
      body: ReturnStatement[35,60]
        argument: SequenceExpression[42,60]
          expressions[0]: CallExpression[42,58]
            callee: MemberExpression[42,53]
              object: Identifier[42,49] name="console"
              property: Identifier[50,53] name="log"
            arguments: Literal[54,57] value="x" raw="\"x\""
          expressions[1]: Identifier[59,60] name="C"
  body[2]: FunctionDeclaration[61,96] generator
    id: Identifier[70,71] name="y"
    body: BlockStatement[73,96]
      body: ReturnStatement[74,95]
        argument: NewExpression[81,95]
          callee: YieldExpression[85,94]
            argument: CallExpression[91,94]
              callee: Identifier[91,92] name="x"
  body[3]: FunctionDeclaration[96,130]
    id: Identifier[105,106] name="g"
    body: BlockStatement[108,130]
      body: ReturnStatement[109,129]
        argument: MemberExpression[116,129]
          object: NewExpression[116,127]
            callee: CallExpression[120,123]
              callee: Identifier[120,121] name="x"
            arguments: Literal[125,126] value=1 raw="1"
          property: Identifier[128,129] name="v"
  body[4]: FunctionDeclaration[130,188]
    id: Identifier[139,140] name="h"
    body: BlockStatement[142,188]
      body[0]: VariableDeclaration[143,153] kind="var"
        declarations: VariableDeclarator[147,152]
          id: Identifier[147,148] name="t"
          init: CallExpression[149,152]
            callee: Identifier[149,150] name="x"
      body[1]: ReturnStatement[153,187]
        argument: NewExpression[160,187]
          callee: MemberExpression[164,187]
            object: MemberExpression[164,175]
              object: Identifier[164,165] name="t"
              property: Identifier[166,175] name="prototype"
            property: Identifier[176,187] name="constructor"
  body[5]: FunctionDeclaration[188,229]
    id: Identifier[197,198] name="k"
    body: BlockStatement[200,229]
      body[0]: VariableDeclaration[201,209] kind="var"
        declarations: VariableDeclarator[205,208]
          id: Identifier[205,206] name="t"
          init: Identifier[207,208] name="C"
      body[1]: ReturnStatement[209,228]
        argument: NewExpression[216,228]
          callee: Identifier[220,221] name="C"
          arguments[0]: CallExpression[222,225]
            callee: Identifier[222,223] name="x"
          arguments[1]: Identifier[226,227] name="t"
  body[6]: VariableDeclaration[229,240] kind="var"
    declarations: VariableDeclarator[233,239]
      id: Identifier[233,235] name="it"
      init: CallExpression[236,239]
        callee: Identifier[236,237] name="y"
  body[7]: ExpressionStatement[240,298]
    expression: SequenceExpression[240,297]
      expressions[0]: CallExpression[240,249]
        callee: MemberExpression[240,247]
          object: Identifier[240,242] name="it"
          property: Identifier[243,247] name="next"
      expressions[1]: CallExpression[250,297]
        callee: MemberExpression[250,261]
          object: Identifier[250,257] name="console"
          property: Identifier[258,261] name="log"
        arguments[0]: MemberExpression[262,280]
          object: MemberExpression[262,278]
            object: CallExpression[262,272]
              callee: MemberExpression[262,269]
                object: Identifier[262,264] name="it"
                property: Identifier[265,269] name="next"
              arguments: Identifier[270,271] name="C"
            property: Identifier[273,278] name="value"
          property: Identifier[279,280] name="v"
        arguments[1]: CallExpression[281,284]
          callee: Identifier[281,282] name="g"
        arguments[2]: MemberExpression[285,290]
          object: CallExpression[285,288]
            callee: Identifier[285,286] name="h"
          property: Identifier[289,290] name="v"
        arguments[3]: MemberExpression[291,296]
          object: CallExpression[291,294]
            callee: Identifier[291,292] name="k"
          property: Identifier[295,296] name="v"
```

## prints {"mode":"beautify"}: code

```
function C() {
  this.v = 1;
}
function x() {
  return console.log("x"), C;
}
function* y() {
  return new (yield x())();
}
function g() {
  return new (x())(1).v;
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
it.next(), console.log(it.next(C).value.v, g(), h().v, k().v);
```

## prints {"mode":"minify"}: code

```
function C(){this.v=1}function x(){return console.log("x"),C}function*y(){return new(yield x())}function g(){return new(x())(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next(),console.log(it.next(C).value.v,g(),h().v,k().v);
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
function C(){this.v=1}function x(){return console.log("x"),C}function*y(){return new(yield x())}function g(){return new(x())(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next(),console.log(it.next(C).value.v,g(),h().v,k().v);
```

## prints {"mode":"copy"}: code

```
function C(){this.v=1}function x(){return console.log("x"),C}function*y(){return new(yield x())}function g(){return new(x())(1).v}function h(){var t=x();return new t.prototype.constructor}function k(){var t=C;return new C(x(),t)}var it=y();it.next(),console.log(it.next(C).value.v,g(),h().v,k().v);
```
