## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] ,[9,10] name[11,12] =[13,14] string[15,18|16,17]="b" ,[18,19] name[20,21] =[22,23] num[24,25] ,[25,26] name[27,28] =[29,30] null[31,35] ,[35,36] name[37,38] =[39,40] function[41,49] ([50,51] )[51,52] {[53,54] }[54,55] }[56,57] =[58,59] {[60,61] }[61,62] ;[62,63] const[64,69] {[70,71] name[72,73] =[74,75] string[76,79|77,78]="f" }[80,81] =[82,83] [[84,85] ][85,86] ;[86,87] const[88,93] {[94,95] name[96,97] =[98,99] num[100,101] }[102,103] =[104,105] function[106,114] ([115,116] )[116,117] {[118,119] }[119,120] ;[120,121] const[122,127] {[128,129] name[130,131] =[132,133] num[134,135] }[136,137] =[138,139] ([140,141] )[141,142] =>[143,145] {[146,147] }[147,148] ;[148,149] const[150,155] {[156,157] name[158,159] ,[159,160] ...[161,164] name[164,168] }[169,170] =[171,172] {[173,174] name[175,176] :[176,177] num[178,179] }[180,181] ;[181,182] const[183,188] {[189,190] name[191,192] }[193,194] =[195,196] {[197,198] name[199,200] :[200,201] num[202,203] ,[203,204] name[205,206] :[206,207] num[208,209] }[210,211] ;[211,212] const[213,218] {[219,220] name[221,225] =[226,227] string[228,234|229,233]="kept" ,[234,235] name[236,240] =[241,242] string[243,249|244,248]="read" }[250,251] =[252,253] {[254,255] }[255,256] ;[256,257] name[258,265] .[265,266] name[266,269] ([269,270] name[270,274] )[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: VariableDeclaration[0,63] kind="const"
    declarations: VariableDeclarator[6,62]
      id: ObjectPattern[6,57]
        properties[0]: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
        properties[1]: Property[11,18] shorthand kind="init"
          key: Identifier[11,12] name="b"
          value: AssignmentPattern[11,18]
            left: Identifier[11,12] name="b"
            right: Literal[15,18] value="b" raw="\"b\""
        properties[2]: Property[20,25] shorthand kind="init"
          key: Identifier[20,21] name="c"
          value: AssignmentPattern[20,25]
            left: Identifier[20,21] name="c"
            right: Literal[24,25] value=0 raw="0"
        properties[3]: Property[27,35] shorthand kind="init"
          key: Identifier[27,28] name="d"
          value: AssignmentPattern[27,35]
            left: Identifier[27,28] name="d"
            right: Literal[31,35] raw="null"
        properties[4]: Property[37,55] shorthand kind="init"
          key: Identifier[37,38] name="e"
          value: AssignmentPattern[37,55]
            left: Identifier[37,38] name="e"
            right: FunctionExpression[41,55]
              body: BlockStatement[53,55]
      init: ObjectExpression[60,62]
  body[1]: VariableDeclaration[64,87] kind="const"
    declarations: VariableDeclarator[70,86]
      id: ObjectPattern[70,81]
        properties: Property[72,79] shorthand kind="init"
          key: Identifier[72,73] name="f"
          value: AssignmentPattern[72,79]
            left: Identifier[72,73] name="f"
            right: Literal[76,79] value="f" raw="\"f\""
      init: ArrayExpression[84,86]
  body[2]: VariableDeclaration[88,121] kind="const"
    declarations: VariableDeclarator[94,120]
      id: ObjectPattern[94,103]
        properties: Property[96,101] shorthand kind="init"
          key: Identifier[96,97] name="g"
          value: AssignmentPattern[96,101]
            left: Identifier[96,97] name="g"
            right: Literal[100,101] value=1 raw="1"
      init: FunctionExpression[106,120]
        body: BlockStatement[118,120]
  body[3]: VariableDeclaration[122,149] kind="const"
    declarations: VariableDeclarator[128,148]
      id: ObjectPattern[128,137]
        properties: Property[130,135] shorthand kind="init"
          key: Identifier[130,131] name="h"
          value: AssignmentPattern[130,135]
            left: Identifier[130,131] name="h"
            right: Literal[134,135] value=2 raw="2"
      init: ArrowFunctionExpression[140,148]
        body: BlockStatement[146,148]
  body[4]: VariableDeclaration[150,182] kind="const"
    declarations: VariableDeclarator[156,181]
      id: ObjectPattern[156,170]
        properties[0]: Property[158,159] shorthand kind="init"
          key: Identifier[158,159] name="i"
          value: Identifier[158,159] name="i"
        properties[1]: RestElement[161,168]
          argument: Identifier[164,168] name="rest"
      init: ObjectExpression[173,181]
        properties: Property[175,179] kind="init"
          key: Identifier[175,176] name="x"
          value: Literal[178,179] value=1 raw="1"
  body[5]: VariableDeclaration[183,212] kind="const"
    declarations: VariableDeclarator[189,211]
      id: ObjectPattern[189,194]
        properties: Property[191,192] shorthand kind="init"
          key: Identifier[191,192] name="j"
          value: Identifier[191,192] name="j"
      init: ObjectExpression[197,211]
        properties[0]: Property[199,203] kind="init"
          key: Identifier[199,200] name="j"
          value: Literal[202,203] value=1 raw="1"
        properties[1]: Property[205,209] kind="init"
          key: Identifier[205,206] name="k"
          value: Literal[208,209] value=2 raw="2"
  body[6]: VariableDeclaration[213,257] kind="const"
    declarations: VariableDeclarator[219,256]
      id: ObjectPattern[219,251]
        properties[0]: Property[221,234] shorthand kind="init"
          key: Identifier[221,225] name="kept"
          value: AssignmentPattern[221,234]
            left: Identifier[221,225] name="kept"
            right: Literal[228,234] value="kept" raw="\"kept\""
        properties[1]: Property[236,249] shorthand kind="init"
          key: Identifier[236,240] name="read"
          value: AssignmentPattern[236,249]
            left: Identifier[236,240] name="read"
            right: Literal[243,249] value="read" raw="\"read\""
      init: ObjectExpression[254,256]
  body[7]: ExpressionStatement[258,276]
    expression: CallExpression[258,275]
      callee: MemberExpression[258,269]
        object: Identifier[258,265] name="console"
        property: Identifier[266,269] name="log"
      arguments: Identifier[270,274] name="read"
```

## prints {"mode":"beautify"}: code

```
const { a, b = "b", c = 0, d = null, e = function () {} } = {};
const { f = "f" } = [];
const { g = 1 } = function () {};
const { h = 2 } = () => {};
const { i, ...rest } = { x: 1 };
const { j } = { j: 1, k: 2 };
const { kept = "kept", read = "read" } = {};
console.log(read);
```

## prints {"mode":"minify"}: code

```
const{a,b="b",c=0,d=null,e=function(){}}={};const{f="f"}=[];const{g=1}=function(){};const{h=2}=()=>{};const{i,...rest}={x:1};const{j}={j:1,k:2};const{kept="kept",read="read"}={};console.log(read);
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
let{read=`read`}={};console.log(read);
```

## prints {"mode":"copy"}: code

```
const { a, b = "b", c = 0, d = null, e = function () {} } = {};
const { f = "f" } = [];
const { g = 1 } = function () {};
const { h = 2 } = () => {};
const { i, ...rest } = { x: 1 };
const { j } = { j: 1, k: 2 };
const { kept = "kept", read = "read" } = {};
console.log(read);

```
