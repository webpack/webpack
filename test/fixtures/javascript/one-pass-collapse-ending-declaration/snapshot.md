## tokenizes: tokens

```
comment[0,78|2,78|0,2]// var[79,82] name[83,87] =[88,89] [[90,91] ][91,92] ;[92,93] function[94,102] name[103,107] ([107,108] name[108,112] )[112,113] {[114,115] name[117,121] .[121,122] name[122,126] ([126,127] name[127,131] )[131,132] ;[132,133] return[135,141] {[142,143] default[144,151] :[151,152] name[153,157] ,[157,158] name[159,160] :[160,161] name[162,166] +/-[167,168] string[169,172|170,171]="!" }[173,174] ;[174,175] }[176,177] name[178,188] ([188,189] function[189,197] ([198,199] )[199,200] {[201,202] name[204,211] .[211,212] name[212,215] ([215,216] name[216,217] ,[217,218] name[219,220] ,[220,221] name[222,223] ,[223,224] name[225,229] )[229,230] ;[230,231] }[232,233] )[233,234] ;[234,235] {[236,237] var[239,242] name[243,244] =[245,246] name[247,251] ([251,252] string[252,255|253,254]="w" )[255,256] ,[256,257] name[260,261] =[262,263] name[264,265] .[265,266] name[266,267] ;[267,268] name[270,274] .[274,275] name[275,279] ([279,280] name[280,281] )[281,282] ;[282,283] }[284,285] var[286,289] name[290,291] =[292,293] name[294,298] ([298,299] string[299,302|300,301]="k" )[302,303] ,[303,304] name[306,307] =[308,309] name[310,311] .[311,312] name[312,313] ;[313,314] var[315,318] name[319,322] =[323,324] name[325,329] ([329,330] string[330,333|331,332]="x" )[333,334] ;[334,335] var[336,339] name[340,345] ;[345,346] name[347,352] =[353,354] name[355,358] .[358,359] default[359,366] ;[366,367] var[368,371] name[372,373] =[374,375] name[376,381] ;[381,382] end=383
```

## parses: tree

```
Program[0,383] sourceType="module"
  body[0]: VariableDeclaration[79,93] kind="var"
    declarations: VariableDeclarator[83,92]
      id: Identifier[83,87] name="seen"
      init: ArrayExpression[90,92]
  body[1]: FunctionDeclaration[94,177]
    id: Identifier[103,107] name="load"
    params: Identifier[108,112] name="name"
    body: BlockStatement[114,177]
      body[0]: ExpressionStatement[117,133]
        expression: CallExpression[117,132]
          callee: MemberExpression[117,126]
            object: Identifier[117,121] name="seen"
            property: Identifier[122,126] name="push"
          arguments: Identifier[127,131] name="name"
      body[1]: ReturnStatement[135,175]
        argument: ObjectExpression[142,174]
          properties[0]: Property[144,157] kind="init"
            key: Identifier[144,151] name="default"
            value: Identifier[153,157] name="name"
          properties[1]: Property[159,172] kind="init"
            key: Identifier[159,160] name="y"
            value: BinaryExpression[162,172] operator="+"
              left: Identifier[162,166] name="name"
              right: Literal[169,172] value="!" raw="\"!\""
  body[2]: ExpressionStatement[178,235]
    expression: CallExpression[178,234]
      callee: Identifier[178,188] name="setTimeout"
      arguments: FunctionExpression[189,233]
        body: BlockStatement[201,233]
          body: ExpressionStatement[204,231]
            expression: CallExpression[204,230]
              callee: MemberExpression[204,215]
                object: Identifier[204,211] name="console"
                property: Identifier[212,215] name="log"
              arguments[0]: Identifier[216,217] name="e"
              arguments[1]: Identifier[219,220] name="k"
              arguments[2]: Identifier[222,223] name="l"
              arguments[3]: Identifier[225,229] name="seen"
  body[3]: BlockStatement[236,285]
    body[0]: VariableDeclaration[239,268] kind="var"
      declarations[0]: VariableDeclarator[243,256]
        id: Identifier[243,244] name="w"
        init: CallExpression[247,256]
          callee: Identifier[247,251] name="load"
          arguments: Literal[252,255] value="w" raw="\"w\""
      declarations[1]: VariableDeclarator[260,267]
        id: Identifier[260,261] name="z"
        init: MemberExpression[264,267]
          object: Identifier[264,265] name="w"
          property: Identifier[266,267] name="y"
    body[1]: ExpressionStatement[270,283]
      expression: CallExpression[270,282]
        callee: MemberExpression[270,279]
          object: Identifier[270,274] name="seen"
          property: Identifier[275,279] name="push"
        arguments: Identifier[280,281] name="z"
  body[4]: VariableDeclaration[286,314] kind="var"
    declarations[0]: VariableDeclarator[290,303]
      id: Identifier[290,291] name="k"
      init: CallExpression[294,303]
        callee: Identifier[294,298] name="load"
        arguments: Literal[299,302] value="k" raw="\"k\""
    declarations[1]: VariableDeclarator[306,313]
      id: Identifier[306,307] name="l"
      init: MemberExpression[310,313]
        object: Identifier[310,311] name="k"
        property: Identifier[312,313] name="y"
  body[5]: VariableDeclaration[315,335] kind="var"
    declarations: VariableDeclarator[319,334]
      id: Identifier[319,322] name="mod"
      init: CallExpression[325,334]
        callee: Identifier[325,329] name="load"
        arguments: Literal[330,333] value="x" raw="\"x\""
  body[6]: VariableDeclaration[336,346] kind="var"
    declarations: VariableDeclarator[340,345]
      id: Identifier[340,345] name="value"
  body[7]: ExpressionStatement[347,367]
    expression: AssignmentExpression[347,366] operator="="
      left: Identifier[347,352] name="value"
      right: MemberExpression[355,366]
        object: Identifier[355,358] name="mod"
        property: Identifier[359,366] name="default"
  body[8]: VariableDeclaration[368,382] kind="var"
    declarations: VariableDeclarator[372,381]
      id: Identifier[372,373] name="e"
      init: Identifier[376,381] name="value"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function load(name) {
  seen.push(name);
  return { default: name, y: name + "!" };
}
setTimeout(
  function() {
    console.log(e, k, l, seen);
  }
);
{
  var w = load("w"), z = w.y;
  seen.push(z);
}
var k = load("k"), l = k.y;
var mod = load("x");
var value;
value = mod.default;
var e = value;
```

## prints {"mode":"minify"}: code

```
var seen=[];function load(name){seen.push(name);return{default:name,y:name+"!"}}setTimeout(function(){console.log(e,k,l,seen)});{var w=load("w"),z=w.y;seen.push(z)}var k=load("k"),l=k.y;var mod=load("x");var value;value=mod.default;var e=value;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var seen=[];function load(name){seen.push(name);return{default:name,y:name+"!"}}setTimeout(function(){console.log(e,k,l,seen)});var w=load("w"),z=w.y;seen.push(z);var k=load("k"),l=k.y,mod=load("x"),value=mod.default,e=value;
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":true}: code

```
var seen=[];function load(e){seen.push(e);return{default:e,y:e+"!"}}setTimeout(function(){console.log(e,k,l,seen)});var z=load("w").y;seen.push(z);var k=load("k"),l=k.y,e=load("x").default;
```

## prints {"mode":"copy"}: code

```
// A declaration ending its list folds a declarator into the next one's value.
var seen = [];
function load(name) {
	seen.push(name);
	return { default: name, y: name + "!" };
}
setTimeout(function () {
	console.log(e, k, l, seen);
});
{
	var w = load("w"),
		z = w.y;
	seen.push(z);
}
var k = load("k"),
	l = k.y;
var mod = load("x");
var value;
value = mod.default;
var e = value;

```
