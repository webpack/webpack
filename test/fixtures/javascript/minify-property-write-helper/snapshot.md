## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,22] ,[22,23] name[24,27] ,[27,28] name[29,34] )[34,35] {[36,37] name[39,45] [[45,46] name[46,49] ][49,50] =[51,52] name[53,58] ;[58,59] }[60,61] name[62,72] .[72,73] name[73,79] =[80,81] {[82,83] }[83,84] ;[84,85] name[86,92] ([92,93] name[93,103] .[103,104] name[104,110] ,[110,111] string[112,119|113,118]="first" ,[119,120] function[121,129] ([130,131] )[131,132] {[133,134] return[135,141] name[142,147] ;[147,148] }[149,150] )[150,151] ;[151,152] name[153,159] ([159,160] name[160,170] .[170,171] name[171,177] ,[177,178] string[179,187|180,186]="second" ,[187,188] function[189,197] ([198,199] )[199,200] {[201,202] return[203,209] name[210,215] +/-[216,217] num[218,219] ;[219,220] }[221,222] )[222,223] ;[223,224] const[225,230] name[231,236] =[237,238] num[239,241] ;[241,242] name[243,250] .[250,251] name[251,254] ([254,255] name[255,265] .[265,266] name[266,272] .[272,273] name[273,278] ([278,279] )[279,280] ,[280,281] name[282,292] .[292,293] name[293,299] .[299,300] name[300,306] ([306,307] )[307,308] )[308,309] ;[309,310] end=311
```

## parses: tree

```
Program[0,311] sourceType="module"
  body[0]: FunctionDeclaration[0,61]
    id: Identifier[9,15] name="assign"
    params[0]: Identifier[16,22] name="target"
    params[1]: Identifier[24,27] name="key"
    params[2]: Identifier[29,34] name="value"
    body: BlockStatement[36,61]
      body: ExpressionStatement[39,59]
        expression: AssignmentExpression[39,58] operator="="
          left: MemberExpression[39,50] computed
            object: Identifier[39,45] name="target"
            property: Identifier[46,49] name="key"
          right: Identifier[53,58] name="value"
  body[1]: ExpressionStatement[62,85]
    expression: AssignmentExpression[62,84] operator="="
      left: MemberExpression[62,79]
        object: Identifier[62,72] name="globalThis"
        property: Identifier[73,79] name="holder"
      right: ObjectExpression[82,84]
  body[2]: ExpressionStatement[86,152]
    expression: CallExpression[86,151]
      callee: Identifier[86,92] name="assign"
      arguments[0]: MemberExpression[93,110]
        object: Identifier[93,103] name="globalThis"
        property: Identifier[104,110] name="holder"
      arguments[1]: Literal[112,119] value="first" raw="\"first\""
      arguments[2]: FunctionExpression[121,150]
        body: BlockStatement[133,150]
          body: ReturnStatement[135,148]
            argument: Identifier[142,147] name="value"
  body[3]: ExpressionStatement[153,224]
    expression: CallExpression[153,223]
      callee: Identifier[153,159] name="assign"
      arguments[0]: MemberExpression[160,177]
        object: Identifier[160,170] name="globalThis"
        property: Identifier[171,177] name="holder"
      arguments[1]: Literal[179,187] value="second" raw="\"second\""
      arguments[2]: FunctionExpression[189,222]
        body: BlockStatement[201,222]
          body: ReturnStatement[203,220]
            argument: BinaryExpression[210,219] operator="+"
              left: Identifier[210,215] name="value"
              right: Literal[218,219] value=1 raw="1"
  body[4]: VariableDeclaration[225,242] kind="const"
    declarations: VariableDeclarator[231,241]
      id: Identifier[231,236] name="value"
      init: Literal[239,241] value=42 raw="42"
  body[5]: ExpressionStatement[243,310]
    expression: CallExpression[243,309]
      callee: MemberExpression[243,254]
        object: Identifier[243,250] name="console"
        property: Identifier[251,254] name="log"
      arguments[0]: CallExpression[255,280]
        callee: MemberExpression[255,278]
          object: MemberExpression[255,272]
            object: Identifier[255,265] name="globalThis"
            property: Identifier[266,272] name="holder"
          property: Identifier[273,278] name="first"
      arguments[1]: CallExpression[282,308]
        callee: MemberExpression[282,306]
          object: MemberExpression[282,299]
            object: Identifier[282,292] name="globalThis"
            property: Identifier[293,299] name="holder"
          property: Identifier[300,306] name="second"
```

## prints {"mode":"beautify"}: code

```
function assign(target, key, value) {
  target[key] = value;
}
globalThis.holder = {};
assign(
  globalThis.holder,
  "first",
  function () {
    return value;
  }
);
assign(
  globalThis.holder,
  "second",
  function () {
    return value + 1;
  }
);
const value = 42;
console.log(globalThis.holder.first(), globalThis.holder.second());
```

## prints {"mode":"minify"}: code

```
function assign(target,key,value){target[key]=value}globalThis.holder={};assign(globalThis.holder,"first",function(){return value});assign(globalThis.holder,"second",function(){return value+1});const value=42;console.log(globalThis.holder.first(),globalThis.holder.second());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
globalThis.holder={},globalThis.holder.first=function(){return value},globalThis.holder.second=function(){return value+1};let value=42;console.log(globalThis.holder.first(),globalThis.holder.second());
```

## prints {"mode":"copy"}: code

```
function assign(target, key, value) {
	target[key] = value;
}
globalThis.holder = {};
assign(globalThis.holder, "first", function () { return value; });
assign(globalThis.holder, "second", function () { return value + 1; });
const value = 42;
console.log(globalThis.holder.first(), globalThis.holder.second());

```
