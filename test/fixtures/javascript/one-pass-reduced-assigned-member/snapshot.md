## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] }[9,10] ;[10,11] function[12,20] name[21,22] ([22,23] )[23,24] {[25,26] name[28,35] .[35,36] name[36,39] ([39,40] string[40,43|41,42]="g" )[43,44] ;[44,45] }[46,47] ([48,49] function[49,57] ([58,59] )[59,60] {[61,62] return[64,70] name[71,72] ;[72,73] }[74,75] )[75,76] ([76,77] )[77,78] .[78,79] name[79,80] =[81,82] num[83,85] ;[85,86] ([87,88] function[88,96] ([97,98] )[98,99] {[100,101] name[103,104] ([104,105] )[105,106] ;[106,107] return[109,115] name[116,117] ;[117,118] }[119,120] )[120,121] ([121,122] )[122,123] .[123,124] name[124,125] =[126,127] num[128,130] ;[130,131] ([132,133] function[133,141] ([142,143] )[143,144] {[145,146] return[148,154] {[155,156] }[156,157] ;[157,158] }[159,160] )[160,161] ([161,162] )[162,163] .[163,164] name[164,165] =[166,167] num[168,170] ;[170,171] ([172,173] function[173,181] ([182,183] )[183,184] {[185,186] return[188,194] function[195,203] ([204,205] )[205,206] {[207,208] }[208,209] ;[209,210] }[211,212] )[212,213] ([213,214] )[214,215] .[215,216] name[216,217] =[218,219] num[220,222] ;[222,223] ([224,225] function[225,233] ([234,235] )[235,236] {[237,238] return[240,246] name[247,248] ;[248,249] }[250,251] )[251,252] ([252,253] )[253,254] .[254,255] name[255,256] _=[257,259] num[260,261] ;[261,262] name[263,270] .[270,271] name[271,274] ([274,275] name[275,276] .[276,277] name[277,278] ,[278,279] name[280,281] .[281,282] name[282,283] )[283,284] ;[284,285] end=286
```

## parses: tree

```
Program[0,286] sourceType="module"
  body[0]: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,10]
  body[1]: FunctionDeclaration[12,47]
    id: Identifier[21,22] name="g"
    body: BlockStatement[25,47]
      body: ExpressionStatement[28,45]
        expression: CallExpression[28,44]
          callee: MemberExpression[28,39]
            object: Identifier[28,35] name="console"
            property: Identifier[36,39] name="log"
          arguments: Literal[40,43] value="g" raw="\"g\""
  body[2]: ExpressionStatement[48,86]
    expression: AssignmentExpression[48,85] operator="="
      left: MemberExpression[48,80]
        object: CallExpression[48,78]
          callee: FunctionExpression[49,75]
            body: BlockStatement[61,75]
              body: ReturnStatement[64,73]
                argument: Identifier[71,72] name="o"
        property: Identifier[79,80] name="x"
      right: Literal[83,85] value=10 raw="10"
  body[3]: ExpressionStatement[87,131]
    expression: AssignmentExpression[87,130] operator="="
      left: MemberExpression[87,125]
        object: CallExpression[87,123]
          callee: FunctionExpression[88,120]
            body: BlockStatement[100,120]
              body[0]: ExpressionStatement[103,107]
                expression: CallExpression[103,106]
                  callee: Identifier[103,104] name="g"
              body[1]: ReturnStatement[109,118]
                argument: Identifier[116,117] name="o"
        property: Identifier[124,125] name="y"
      right: Literal[128,130] value=20 raw="20"
  body[4]: ExpressionStatement[132,171]
    expression: AssignmentExpression[132,170] operator="="
      left: MemberExpression[132,165]
        object: CallExpression[132,163]
          callee: FunctionExpression[133,160]
            body: BlockStatement[145,160]
              body: ReturnStatement[148,158]
                argument: ObjectExpression[155,157]
        property: Identifier[164,165] name="z"
      right: Literal[168,170] value=30 raw="30"
  body[5]: ExpressionStatement[172,223]
    expression: AssignmentExpression[172,222] operator="="
      left: MemberExpression[172,217]
        object: CallExpression[172,215]
          callee: FunctionExpression[173,212]
            body: BlockStatement[185,212]
              body: ReturnStatement[188,210]
                argument: FunctionExpression[195,209]
                  body: BlockStatement[207,209]
        property: Identifier[216,217] name="w"
      right: Literal[220,222] value=40 raw="40"
  body[6]: ExpressionStatement[224,262]
    expression: AssignmentExpression[224,261] operator="+="
      left: MemberExpression[224,256]
        object: CallExpression[224,254]
          callee: FunctionExpression[225,251]
            body: BlockStatement[237,251]
              body: ReturnStatement[240,249]
                argument: Identifier[247,248] name="o"
        property: Identifier[255,256] name="x"
      right: Literal[260,261] value=1 raw="1"
  body[7]: ExpressionStatement[263,285]
    expression: CallExpression[263,284]
      callee: MemberExpression[263,274]
        object: Identifier[263,270] name="console"
        property: Identifier[271,274] name="log"
      arguments[0]: MemberExpression[275,278]
        object: Identifier[275,276] name="o"
        property: Identifier[277,278] name="x"
      arguments[1]: MemberExpression[280,283]
        object: Identifier[280,281] name="o"
        property: Identifier[282,283] name="y"
```

## prints {"mode":"beautify"}: code

```
var o = {};
function g() {
  console.log("g");
}
(
  function () {
    return o;
  }()
)
  .x =
  10;
(
  function () {
    g();
    return o;
  }()
)
  .y =
  20;
(
  function () {
    return {};
  }()
)
  .z =
  30;
(
  function () {
    return function () {};
  }()
)
  .w =
  40;
(
  function () {
    return o;
  }()
)
  .x +=
  1;
console.log(o.x, o.y);
```

## prints {"mode":"minify"}: code

```
var o={};function g(){console.log("g")}(function(){return o}()).x=10;(function(){g();return o}()).y=20;(function(){return{}}()).z=30;(function(){return function(){}}()).w=40;(function(){return o}()).x+=1;console.log(o.x,o.y);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
var o={};o.x=10;(console.log("g"),o).y=20;({}).z=30;(function(){}).w=40;o.x+=1,console.log(o.x,o.y);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var o={};function g(){console.log("g")}o.x=10,(g(),o).y=20;({}).z=30;(function(){}).w=40;o.x+=1,console.log(o.x,o.y);
```

## prints {"mode":"copy"}: code

```
var o = {};
function g() {
	console.log("g");
}
(function () {
	return o;
})().x = 10;
(function () {
	g();
	return o;
})().y = 20;
(function () {
	return {};
})().z = 30;
(function () {
	return function () {};
})().w = 40;
(function () {
	return o;
})().x += 1;
console.log(o.x, o.y);

```
