## tokenizes: tokens

```
var[0,3] name[4,7] =[7,8] name[8,15] .[15,16] name[16,19] ,[19,20] name[20,25] =[25,26] {[26,27] }[27,28] ,[28,29] name[29,32] =[32,33] string[33,36|34,35]="k" ,[36,37] name[37,43] =[43,44] {[44,45] }[45,46] ;[46,47] const[47,52] {[53,54] name[55,56] }[57,58] =[59,60] {[61,62] name[63,66] name[67,68] ([68,69] )[69,70] {[71,72] return[73,79] name[80,83] ([83,84] string[84,92|85,91]="getter" )[92,93] ;[93,94] }[95,96] }[97,98] ;[98,99] const[100,105] {[106,107] name[108,109] }[110,111] =[112,113] {[114,115] name[116,125] :[125,126] name[127,132] }[133,134] ;[134,135] const[136,141] {[142,143] name[144,145] =[146,147] name[148,151] ([151,152] string[152,161|153,160]="default" )[161,162] }[163,164] =[165,166] {[167,168] }[168,169] ;[169,170] const[171,176] {[177,178] name[179,188] :[188,189] name[190,191] }[192,193] =[194,195] ([196,197] )[197,198] =>[199,201] {[202,203] }[203,204] ;[204,205] const[206,211] {[212,213] name[214,220] :[220,221] name[222,223] }[224,225] =[226,227] function[228,236] ([237,238] )[238,239] {[240,241] }[241,242] ;[242,243] const[244,249] {[250,251] [[252,253] name[253,256] ][256,257] :[257,258] name[259,260] }[261,262] =[263,264] {[265,266] }[266,267] ;[267,268] const[269,274] {[275,276] name[277,278] }[279,280] =[281,282] name[283,289] ;[289,290] const[291,296] {[297,298] name[299,300] :[300,301] {[302,303] name[304,305] }[306,307] }[308,309] =[310,311] {[312,313] name[314,315] :[315,316] {[317,318] }[318,319] }[320,321] ;[321,322] const[323,328] [[329,330] name[330,331] ][331,332] =[333,334] [[335,336] ][336,337] ;[337,338] const[339,344] {[345,346] name[347,348] }[349,350] =[351,352] {[353,354] name[355,356] :[356,357] name[358,361] ([361,362] string[362,369|363,368]="value" )[369,370] }[371,372] ;[372,373] const[374,379] {[380,381] ...[382,385] name[385,386] }[387,388] =[389,390] [[391,392] ][392,393] ;[393,394] end=395
```

## parses: tree

```
Program[0,395] sourceType="module"
  body[0]: VariableDeclaration[0,47] kind="var"
    declarations[0]: VariableDeclarator[4,19]
      id: Identifier[4,7] name="log"
      init: MemberExpression[8,19]
        object: Identifier[8,15] name="console"
        property: Identifier[16,19] name="log"
    declarations[1]: VariableDeclarator[20,28]
      id: Identifier[20,25] name="proto"
      init: ObjectExpression[26,28]
    declarations[2]: VariableDeclarator[29,36]
      id: Identifier[29,32] name="key"
      init: Literal[33,36] value="k" raw="\"k\""
    declarations[3]: VariableDeclarator[37,46]
      id: Identifier[37,43] name="source"
      init: ObjectExpression[44,46]
  body[1]: VariableDeclaration[47,99] kind="const"
    declarations: VariableDeclarator[53,98]
      id: ObjectPattern[53,58]
        properties: Property[55,56] shorthand kind="init"
          key: Identifier[55,56] name="a"
          value: Identifier[55,56] name="a"
      init: ObjectExpression[61,98]
        properties: Property[63,96] kind="get"
          key: Identifier[67,68] name="a"
          value: FunctionExpression[68,96]
            body: BlockStatement[71,96]
              body: ReturnStatement[73,94]
                argument: CallExpression[80,93]
                  callee: Identifier[80,83] name="log"
                  arguments: Literal[84,92] value="getter" raw="\"getter\""
  body[2]: VariableDeclaration[100,135] kind="const"
    declarations: VariableDeclarator[106,134]
      id: ObjectPattern[106,111]
        properties: Property[108,109] shorthand kind="init"
          key: Identifier[108,109] name="b"
          value: Identifier[108,109] name="b"
      init: ObjectExpression[114,134]
        properties: Property[116,132] kind="init"
          key: Identifier[116,125] name="__proto__"
          value: Identifier[127,132] name="proto"
  body[3]: VariableDeclaration[136,170] kind="const"
    declarations: VariableDeclarator[142,169]
      id: ObjectPattern[142,164]
        properties: Property[144,162] shorthand kind="init"
          key: Identifier[144,145] name="c"
          value: AssignmentPattern[144,162]
            left: Identifier[144,145] name="c"
            right: CallExpression[148,162]
              callee: Identifier[148,151] name="log"
              arguments: Literal[152,161] value="default" raw="\"default\""
      init: ObjectExpression[167,169]
  body[4]: VariableDeclaration[171,205] kind="const"
    declarations: VariableDeclarator[177,204]
      id: ObjectPattern[177,193]
        properties: Property[179,191] kind="init"
          key: Identifier[179,188] name="arguments"
          value: Identifier[190,191] name="d"
      init: ArrowFunctionExpression[196,204]
        body: BlockStatement[202,204]
  body[5]: VariableDeclaration[206,243] kind="const"
    declarations: VariableDeclarator[212,242]
      id: ObjectPattern[212,225]
        properties: Property[214,223] kind="init"
          key: Identifier[214,220] name="caller"
          value: Identifier[222,223] name="e"
      init: FunctionExpression[228,242]
        body: BlockStatement[240,242]
  body[6]: VariableDeclaration[244,268] kind="const"
    declarations: VariableDeclarator[250,267]
      id: ObjectPattern[250,262]
        properties: Property[252,260] computed kind="init"
          key: Identifier[253,256] name="key"
          value: Identifier[259,260] name="f"
      init: ObjectExpression[265,267]
  body[7]: VariableDeclaration[269,290] kind="const"
    declarations: VariableDeclarator[275,289]
      id: ObjectPattern[275,280]
        properties: Property[277,278] shorthand kind="init"
          key: Identifier[277,278] name="g"
          value: Identifier[277,278] name="g"
      init: Identifier[283,289] name="source"
  body[8]: VariableDeclaration[291,322] kind="const"
    declarations: VariableDeclarator[297,321]
      id: ObjectPattern[297,309]
        properties: Property[299,307] kind="init"
          key: Identifier[299,300] name="h"
          value: ObjectPattern[302,307]
            properties: Property[304,305] shorthand kind="init"
              key: Identifier[304,305] name="i"
              value: Identifier[304,305] name="i"
      init: ObjectExpression[312,321]
        properties: Property[314,319] kind="init"
          key: Identifier[314,315] name="h"
          value: ObjectExpression[317,319]
  body[9]: VariableDeclaration[323,338] kind="const"
    declarations: VariableDeclarator[329,337]
      id: ArrayPattern[329,332]
        elements: Identifier[330,331] name="j"
      init: ArrayExpression[335,337]
  body[10]: VariableDeclaration[339,373] kind="const"
    declarations: VariableDeclarator[345,372]
      id: ObjectPattern[345,350]
        properties: Property[347,348] shorthand kind="init"
          key: Identifier[347,348] name="k"
          value: Identifier[347,348] name="k"
      init: ObjectExpression[353,372]
        properties: Property[355,370] kind="init"
          key: Identifier[355,356] name="k"
          value: CallExpression[358,370]
            callee: Identifier[358,361] name="log"
            arguments: Literal[362,369] value="value" raw="\"value\""
  body[11]: VariableDeclaration[374,394] kind="const"
    declarations: VariableDeclarator[380,393]
      id: ObjectPattern[380,388]
        properties: RestElement[382,386]
          argument: Identifier[385,386] name="l"
      init: ArrayExpression[391,393]
```

## prints {"mode":"beautify"}: code

```
var log = console.log, proto = {}, key = "k", source = {};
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
var log=console.log,proto={},key="k",source={};const{a}={get a(){return log("getter")}};const{b}={__proto__:proto};const{c=log("default")}={};const{arguments:d}=()=>{};const{caller:e}=function(){};const{[key]:f}={};const{g}=source;const{h:{i}}={h:{}};const[j]=[];const{k}={k:log("value")};const{...l}=[];
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
var log=console.log;let{a}={get a(){return log(`getter`)}},{b}={__proto__:{}},{c=log(`default`)}={},{arguments:d}=()=>{},{caller:e}=function(){},{k:f}={},{g}={},{h:{}}={h:{}},[j]=[],{...l}=(log(`value`),[]);
```

## prints {"mode":"copy"}: code

```
var log=console.log,proto={},key="k",source={};const { a } = { get a() { return log("getter"); } };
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
