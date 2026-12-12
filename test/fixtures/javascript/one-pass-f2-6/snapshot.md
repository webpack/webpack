## tokenizes: tokens

```
const[0,5] {[6,7] name[8,9] }[10,11] =[12,13] {[14,15] name[16,19] name[20,21] ([21,22] )[22,23] {[24,25] return[26,32] name[33,36] ([36,37] string[37,45|38,44]="getter" )[45,46] ;[46,47] }[48,49] }[50,51] ;[51,52] const[53,58] {[59,60] name[61,62] }[63,64] =[65,66] {[67,68] name[69,78] :[78,79] name[80,85] }[86,87] ;[87,88] const[89,94] {[95,96] name[97,98] =[99,100] name[101,104] ([104,105] string[105,114|106,113]="default" )[114,115] }[116,117] =[118,119] {[120,121] }[121,122] ;[122,123] const[124,129] {[130,131] name[132,141] :[141,142] name[143,144] }[145,146] =[147,148] ([149,150] )[150,151] =>[152,154] {[155,156] }[156,157] ;[157,158] const[159,164] {[165,166] name[167,173] :[173,174] name[175,176] }[177,178] =[179,180] function[181,189] ([190,191] )[191,192] {[193,194] }[194,195] ;[195,196] const[197,202] {[203,204] [[205,206] name[206,209] ][209,210] :[210,211] name[212,213] }[214,215] =[216,217] {[218,219] }[219,220] ;[220,221] const[222,227] {[228,229] name[230,231] }[232,233] =[234,235] name[236,242] ;[242,243] const[244,249] {[250,251] name[252,253] :[253,254] {[255,256] name[257,258] }[259,260] }[261,262] =[263,264] {[265,266] name[267,268] :[268,269] {[270,271] }[271,272] }[273,274] ;[274,275] const[276,281] [[282,283] name[283,284] ][284,285] =[286,287] [[288,289] ][289,290] ;[290,291] const[292,297] {[298,299] name[300,301] }[302,303] =[304,305] {[306,307] name[308,309] :[309,310] name[311,314] ([314,315] string[315,322|316,321]="value" )[322,323] }[324,325] ;[325,326] const[327,332] {[333,334] ...[335,338] name[338,339] }[340,341] =[342,343] [[344,345] ][345,346] ;[346,347] end=348
```

## parses: tree

```
Program[0,348] sourceType="module"
  body[0]: VariableDeclaration[0,52] kind="const"
    declarations: VariableDeclarator[6,51]
      id: ObjectPattern[6,11]
        properties: Property[8,9] shorthand kind="init"
          key: Identifier[8,9] name="a"
          value: Identifier[8,9] name="a"
      init: ObjectExpression[14,51]
        properties: Property[16,49] kind="get"
          key: Identifier[20,21] name="a"
          value: FunctionExpression[21,49]
            body: BlockStatement[24,49]
              body: ReturnStatement[26,47]
                argument: CallExpression[33,46]
                  callee: Identifier[33,36] name="log"
                  arguments: Literal[37,45] value="getter" raw="\"getter\""
  body[1]: VariableDeclaration[53,88] kind="const"
    declarations: VariableDeclarator[59,87]
      id: ObjectPattern[59,64]
        properties: Property[61,62] shorthand kind="init"
          key: Identifier[61,62] name="b"
          value: Identifier[61,62] name="b"
      init: ObjectExpression[67,87]
        properties: Property[69,85] kind="init"
          key: Identifier[69,78] name="__proto__"
          value: Identifier[80,85] name="proto"
  body[2]: VariableDeclaration[89,123] kind="const"
    declarations: VariableDeclarator[95,122]
      id: ObjectPattern[95,117]
        properties: Property[97,115] shorthand kind="init"
          key: Identifier[97,98] name="c"
          value: AssignmentPattern[97,115]
            left: Identifier[97,98] name="c"
            right: CallExpression[101,115]
              callee: Identifier[101,104] name="log"
              arguments: Literal[105,114] value="default" raw="\"default\""
      init: ObjectExpression[120,122]
  body[3]: VariableDeclaration[124,158] kind="const"
    declarations: VariableDeclarator[130,157]
      id: ObjectPattern[130,146]
        properties: Property[132,144] kind="init"
          key: Identifier[132,141] name="arguments"
          value: Identifier[143,144] name="d"
      init: ArrowFunctionExpression[149,157]
        body: BlockStatement[155,157]
  body[4]: VariableDeclaration[159,196] kind="const"
    declarations: VariableDeclarator[165,195]
      id: ObjectPattern[165,178]
        properties: Property[167,176] kind="init"
          key: Identifier[167,173] name="caller"
          value: Identifier[175,176] name="e"
      init: FunctionExpression[181,195]
        body: BlockStatement[193,195]
  body[5]: VariableDeclaration[197,221] kind="const"
    declarations: VariableDeclarator[203,220]
      id: ObjectPattern[203,215]
        properties: Property[205,213] computed kind="init"
          key: Identifier[206,209] name="key"
          value: Identifier[212,213] name="f"
      init: ObjectExpression[218,220]
  body[6]: VariableDeclaration[222,243] kind="const"
    declarations: VariableDeclarator[228,242]
      id: ObjectPattern[228,233]
        properties: Property[230,231] shorthand kind="init"
          key: Identifier[230,231] name="g"
          value: Identifier[230,231] name="g"
      init: Identifier[236,242] name="source"
  body[7]: VariableDeclaration[244,275] kind="const"
    declarations: VariableDeclarator[250,274]
      id: ObjectPattern[250,262]
        properties: Property[252,260] kind="init"
          key: Identifier[252,253] name="h"
          value: ObjectPattern[255,260]
            properties: Property[257,258] shorthand kind="init"
              key: Identifier[257,258] name="i"
              value: Identifier[257,258] name="i"
      init: ObjectExpression[265,274]
        properties: Property[267,272] kind="init"
          key: Identifier[267,268] name="h"
          value: ObjectExpression[270,272]
  body[8]: VariableDeclaration[276,291] kind="const"
    declarations: VariableDeclarator[282,290]
      id: ArrayPattern[282,285]
        elements: Identifier[283,284] name="j"
      init: ArrayExpression[288,290]
  body[9]: VariableDeclaration[292,326] kind="const"
    declarations: VariableDeclarator[298,325]
      id: ObjectPattern[298,303]
        properties: Property[300,301] shorthand kind="init"
          key: Identifier[300,301] name="k"
          value: Identifier[300,301] name="k"
      init: ObjectExpression[306,325]
        properties: Property[308,323] kind="init"
          key: Identifier[308,309] name="k"
          value: CallExpression[311,323]
            callee: Identifier[311,314] name="log"
            arguments: Literal[315,322] value="value" raw="\"value\""
  body[10]: VariableDeclaration[327,347] kind="const"
    declarations: VariableDeclarator[333,346]
      id: ObjectPattern[333,341]
        properties: RestElement[335,339]
          argument: Identifier[338,339] name="l"
      init: ArrayExpression[344,346]
```

## prints {"mode":"beautify"}: code

```
const { a } =
  {
    get a() {
      return log("getter");
    }
  };
const { b } = { __proto__: proto };
const { c = log("default") } = {};
const { arguments: d } = () => {};
const { caller: e } = function() {};
const { [key]: f } = {};
const { g } = source;
const { h: { i } } = { h: {} };
const [j] = [];
const { k } = { k: log("value") };
const { ...l } = [];
```

## prints {"mode":"minify"}: code

```
const{a}={get a(){return log("getter")}};const{b}={__proto__:proto};const{c=log("default")}={};const{arguments:d}=()=>{};const{caller:e}=function(){};const{[key]:f}={};const{g}=source;const{h:{i}}={h:{}};const[j]=[];const{k}={k:log("value")};const{...l}=[];
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
let{a}={get a(){return log(`getter`)}},{b}={__proto__:proto},{c=log(`default`)}={},{arguments:d}=()=>{},{caller:e}=function(){},{[key]:f}={},{g}=source,{h:{}}={h:{}},[j]=[],{...l}=(log(`value`),[]);
```

## prints {"mode":"copy"}: code

```
const { a } = { get a() { return log("getter"); } };
const { b } = { __proto__: proto };
const { c = log("default") } = {};
const { arguments: d } = () => {};
const { caller: e } = function () {};
const { [key]: f } = {};
const { g } = source;
const { h: { i } } = { h: {} };
const [j] = [];
const { k } = { k: log("value") };
const { ...l } = [];

```
