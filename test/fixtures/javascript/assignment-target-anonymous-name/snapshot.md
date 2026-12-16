## tokenizes: tokens

```
var[0,3] name[4,6] ;[6,7] ([8,9] name[9,11] )[11,12] =[13,14] function[15,23] ([24,25] )[25,26] {[27,28] }[28,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] name[43,45] .[45,46] name[46,50] )[50,51] ;[51,52] ([53,54] name[54,56] )[56,57] =[58,59] ([60,61] )[61,62] =>[63,65] {[66,67] }[67,68] ;[68,69] name[70,77] .[77,78] name[78,81] ([81,82] name[82,84] .[84,85] name[85,89] )[89,90] ;[90,91] ([92,93] name[93,95] )[95,96] =[97,98] class[99,104] {[105,106] }[106,107] ;[107,108] name[109,116] .[116,117] name[117,120] ([120,121] name[121,123] .[123,124] name[124,128] )[128,129] ;[129,130] name[131,133] =[134,135] null[136,140] ;[140,141] ([142,143] name[143,145] )[145,146] _=[147,150] function[151,159] ([160,161] )[161,162] {[163,164] }[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[179,181] .[181,182] name[182,186] )[186,187] ;[187,188] name[189,191] =[192,193] true[194,198] ;[198,199] ([200,201] name[201,203] )[203,204] _=[205,208] function[209,217] ([218,219] )[219,220] {[221,222] }[222,223] ;[223,224] name[225,232] .[232,233] name[233,236] ([236,237] name[237,239] .[239,240] name[240,244] )[244,245] ;[245,246] name[247,249] =[250,251] null[252,256] ;[256,257] ([258,259] name[259,261] )[261,262] _=[263,266] function[267,275] ([276,277] )[277,278] {[279,280] }[280,281] ;[281,282] name[283,290] .[290,291] name[291,294] ([294,295] name[295,297] .[297,298] name[298,302] )[302,303] ;[303,304] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: VariableDeclaration[0,7] kind="var"
    declarations: VariableDeclarator[4,6]
      id: Identifier[4,6] name="fn"
  body[1]: ExpressionStatement[8,30]
    expression: AssignmentExpression[8,29] operator="="
      left: Identifier[9,11] name="fn"
      right: FunctionExpression[15,29]
        body: BlockStatement[27,29]
  body[2]: ExpressionStatement[31,52]
    expression: CallExpression[31,51]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments: MemberExpression[43,50]
        object: Identifier[43,45] name="fn"
        property: Identifier[46,50] name="name"
  body[3]: ExpressionStatement[53,69]
    expression: AssignmentExpression[53,68] operator="="
      left: Identifier[54,56] name="fn"
      right: ArrowFunctionExpression[60,68]
        body: BlockStatement[66,68]
  body[4]: ExpressionStatement[70,91]
    expression: CallExpression[70,90]
      callee: MemberExpression[70,81]
        object: Identifier[70,77] name="console"
        property: Identifier[78,81] name="log"
      arguments: MemberExpression[82,89]
        object: Identifier[82,84] name="fn"
        property: Identifier[85,89] name="name"
  body[5]: ExpressionStatement[92,108]
    expression: AssignmentExpression[92,107] operator="="
      left: Identifier[93,95] name="fn"
      right: ClassExpression[99,107]
        body: ClassBody[105,107]
  body[6]: ExpressionStatement[109,130]
    expression: CallExpression[109,129]
      callee: MemberExpression[109,120]
        object: Identifier[109,116] name="console"
        property: Identifier[117,120] name="log"
      arguments: MemberExpression[121,128]
        object: Identifier[121,123] name="fn"
        property: Identifier[124,128] name="name"
  body[7]: ExpressionStatement[131,141]
    expression: AssignmentExpression[131,140] operator="="
      left: Identifier[131,133] name="fn"
      right: Literal[136,140] raw="null"
  body[8]: ExpressionStatement[142,166]
    expression: AssignmentExpression[142,165] operator="||="
      left: Identifier[143,145] name="fn"
      right: FunctionExpression[151,165]
        body: BlockStatement[163,165]
  body[9]: ExpressionStatement[167,188]
    expression: CallExpression[167,187]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments: MemberExpression[179,186]
        object: Identifier[179,181] name="fn"
        property: Identifier[182,186] name="name"
  body[10]: ExpressionStatement[189,199]
    expression: AssignmentExpression[189,198] operator="="
      left: Identifier[189,191] name="fn"
      right: Literal[194,198] value=true raw="true"
  body[11]: ExpressionStatement[200,224]
    expression: AssignmentExpression[200,223] operator="&&="
      left: Identifier[201,203] name="fn"
      right: FunctionExpression[209,223]
        body: BlockStatement[221,223]
  body[12]: ExpressionStatement[225,246]
    expression: CallExpression[225,245]
      callee: MemberExpression[225,236]
        object: Identifier[225,232] name="console"
        property: Identifier[233,236] name="log"
      arguments: MemberExpression[237,244]
        object: Identifier[237,239] name="fn"
        property: Identifier[240,244] name="name"
  body[13]: ExpressionStatement[247,257]
    expression: AssignmentExpression[247,256] operator="="
      left: Identifier[247,249] name="fn"
      right: Literal[252,256] raw="null"
  body[14]: ExpressionStatement[258,282]
    expression: AssignmentExpression[258,281] operator="??="
      left: Identifier[259,261] name="fn"
      right: FunctionExpression[267,281]
        body: BlockStatement[279,281]
  body[15]: ExpressionStatement[283,304]
    expression: CallExpression[283,303]
      callee: MemberExpression[283,294]
        object: Identifier[283,290] name="console"
        property: Identifier[291,294] name="log"
      arguments: MemberExpression[295,302]
        object: Identifier[295,297] name="fn"
        property: Identifier[298,302] name="name"
```

## prints {"mode":"beautify"}: code

```
var fn;
fn = function () {};
console.log(fn.name);
fn = () => {};
console.log(fn.name);
fn = class {};
console.log(fn.name);
fn = null;
fn ||= function () {};
console.log(fn.name);
fn = true;
fn &&= function () {};
console.log(fn.name);
fn = null;
fn ??= function () {};
console.log(fn.name);
```

## prints {"mode":"minify"}: code

```
var fn;fn=function(){};console.log(fn.name);fn=()=>{};console.log(fn.name);fn=class{};console.log(fn.name);fn=null;fn||=function(){};console.log(fn.name);fn=true;fn&&=function(){};console.log(fn.name);fn=null;fn??=function(){};console.log(fn.name);
```

## prints {"mode":"minify","compress":{},"mangle":{},"keep_fnames":true,"keep_classnames":true}: code

```
var fn;(fn)=function(){},console.log(fn.name),(fn)=()=>{},console.log(fn.name),(fn)=class{},console.log(fn.name),fn=null,(fn)||=function(){},console.log(fn.name),fn=!0,(fn)&&=function(){},console.log(fn.name),fn=null,(fn)??=function(){},console.log(fn.name);
```

## prints {"mode":"copy"}: code

```
var fn;
(fn) = function () {};
console.log(fn.name);
(fn) = () => {};
console.log(fn.name);
(fn) = class {};
console.log(fn.name);
fn = null;
(fn) ||= function () {};
console.log(fn.name);
fn = true;
(fn) &&= function () {};
console.log(fn.name);
fn = null;
(fn) ??= function () {};
console.log(fn.name);

```
