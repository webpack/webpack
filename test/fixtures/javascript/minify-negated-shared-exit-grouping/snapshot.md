## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] [[10,11] ][11,12] ;[12,13] function[13,21] name[22,23] ([23,24] name[24,28] ,[28,29] name[29,30] ,[30,31] name[31,32] )[32,33] {[33,34] if[34,36] ([36,37] !/~[37,38] name[38,42] )[42,43] return[43,49] this[50,54] ;[54,55] name[55,56] ([56,57] )[57,58] ||[58,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[64,69] .[69,70] name[70,74] ([74,75] string[75,81|76,80]="tail" )[81,82] ;[82,83] return[83,89] this[90,94] }[94,95] name[95,102] .[102,103] name[103,107] =[107,108] name[108,109] ;[109,110] name[110,111] ([111,112] true[112,116] ,[116,117] ([117,118] )[118,119] =>[119,121] {[121,122] name[122,127] .[127,128] name[128,132] ([132,133] string[133,136|134,135]="a" )[136,137] ;[137,138] return[138,144] false[145,150] }[150,151] ,[151,152] ([152,153] )[153,154] =>[154,156] name[156,161] .[161,162] name[162,166] ([166,167] string[167,170|168,169]="b" )[170,171] )[171,172] ;[172,173] name[173,180] .[180,181] name[181,184] ([184,185] name[185,190] .[190,191] name[191,195] ([195,196] string[196,199|197,198]="," )[199,200] )[200,201] end=202
```

## parses: tree

```
Program[0,202] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,9] name="steps"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[13,95]
    id: Identifier[22,23] name="f"
    params[0]: Identifier[24,28] name="flag"
    params[1]: Identifier[29,30] name="a"
    params[2]: Identifier[31,32] name="b"
    body: BlockStatement[33,95]
      body[0]: IfStatement[34,55]
        test: UnaryExpression[37,42] prefix operator="!"
          argument: Identifier[38,42] name="flag"
        consequent: ReturnStatement[43,55]
          argument: ThisExpression[50,54]
      body[1]: ExpressionStatement[55,64]
        expression: LogicalExpression[55,63] operator="||"
          left: CallExpression[55,58]
            callee: Identifier[55,56] name="a"
          right: CallExpression[60,63]
            callee: Identifier[60,61] name="b"
      body[2]: ExpressionStatement[64,83]
        expression: CallExpression[64,82]
          callee: MemberExpression[64,74]
            object: Identifier[64,69] name="steps"
            property: Identifier[70,74] name="push"
          arguments: Literal[75,81] value="tail" raw="'tail'"
      body[3]: ReturnStatement[83,94]
        argument: ThisExpression[90,94]
  body[2]: ExpressionStatement[95,110]
    expression: AssignmentExpression[95,109] operator="="
      left: MemberExpression[95,107]
        object: Identifier[95,102] name="console"
        property: Identifier[103,107] name="keep"
      right: Identifier[108,109] name="f"
  body[3]: ExpressionStatement[110,173]
    expression: CallExpression[110,172]
      callee: Identifier[110,111] name="f"
      arguments[0]: Literal[112,116] value=true raw="true"
      arguments[1]: ArrowFunctionExpression[117,151]
        body: BlockStatement[121,151]
          body[0]: ExpressionStatement[122,138]
            expression: CallExpression[122,137]
              callee: MemberExpression[122,132]
                object: Identifier[122,127] name="steps"
                property: Identifier[128,132] name="push"
              arguments: Literal[133,136] value="a" raw="'a'"
          body[1]: ReturnStatement[138,150]
            argument: Literal[145,150] value=false raw="false"
      arguments[2]: ArrowFunctionExpression[152,171] expression
        body: CallExpression[156,171]
          callee: MemberExpression[156,166]
            object: Identifier[156,161] name="steps"
            property: Identifier[162,166] name="push"
          arguments: Literal[167,170] value="b" raw="'b'"
  body[4]: ExpressionStatement[173,201]
    expression: CallExpression[173,201]
      callee: MemberExpression[173,184]
        object: Identifier[173,180] name="console"
        property: Identifier[181,184] name="log"
      arguments: CallExpression[185,200]
        callee: MemberExpression[185,195]
          object: Identifier[185,190] name="steps"
          property: Identifier[191,195] name="join"
        arguments: Literal[196,199] value="," raw="','"
```

## prints {"mode":"beautify"}: code

```
var steps = [];
function f(flag, a, b) {
  if (!flag) return this;
  a() || b();
  steps.push("tail");
  return this;
}
console.keep = f;
f(
  true,
  () => {
    steps.push("a");
    return false;
  },
  () => steps.push("b")
);
console.log(steps.join(","));
```

## prints {"mode":"minify"}: code

```
var steps=[];function f(flag,a,b){if(!flag)return this;a()||b();steps.push("tail");return this}console.keep=f;f(true,()=>{steps.push("a");return false},()=>steps.push("b"));console.log(steps.join(","));
```

## prints {"compress":true,"mangle":false,"ecma":2020,"mode":"minify"}: code

```
var steps=[];function f(flag,a,b){return flag&&(a()||b(),steps.push(`tail`)),this}console.keep=f,f(!0,()=>(steps.push(`a`),!1),()=>steps.push(`b`)),console.log(steps.join(`,`));
```

## prints {"mode":"copy"}: code

```
var steps=[];function f(flag,a,b){if(!flag)return this;a()||b();steps.push('tail');return this}console.keep=f;f(true,()=>{steps.push('a');return false},()=>steps.push('b'));console.log(steps.join(','))

```
