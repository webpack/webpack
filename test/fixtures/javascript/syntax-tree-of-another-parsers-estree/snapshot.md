## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] import[14,20] name[21,22] name[23,27] string[28,38|29,37]="./d.json" with[39,43] {[44,45] name[46,50] :[50,51] string[52,58|53,57]="json" }[59,60] ;[60,61] export[62,68] {[69,70] name[71,72] name[73,75] name[76,77] }[78,79] name[80,84] string[85,93|86,92]="./e.js" with[94,98] {[99,100] name[101,105] :[105,106] string[107,111|108,110]="js" }[112,113] ;[113,114] export[115,121] *[122,123] name[124,128] string[129,137|130,136]="./f.js" ;[137,138] name[139,140] ([140,141] num[141,142] ,[142,143] string[144,147|145,146]="s" ,[147,148] [[149,150] name[150,151] ,[151,152] ...[153,156] name[156,157] ][157,158] ,[158,159] {[160,161] name[162,163] :[163,164] name[165,166] }[167,168] ,[168,169] ([170,171] ([171,172] ([172,173] ([173,174] ([174,175] ([175,176] ([176,177] ([177,178] ([178,179] ([179,180] ([180,181] ([181,182] ([182,183] ([183,184] ([184,185] ([185,186] ([186,187] ([187,188] ([188,189] ([189,190] name[190,191] )[191,192] )[192,193] )[193,194] )[194,195] )[195,196] )[196,197] )[197,198] )[198,199] )[199,200] )[200,201] )[201,202] )[202,203] )[203,204] )[204,205] )[205,206] )[206,207] )[207,208] )[208,209] )[209,210] )[210,211] )[211,212] ;[212,213] end=214
```

## parses: tree

```
Program[0,214] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ImportDeclaration[14,61]
    specifiers: ImportDefaultSpecifier[21,22]
      local: Identifier[21,22] name="d"
    source: Literal[28,38] value="./d.json" raw="\"./d.json\""
    attributes: ImportAttribute[46,58]
      key: Identifier[46,50] name="type"
      value: Literal[52,58] value="json" raw="\"json\""
  body[2]: ExportNamedDeclaration[62,114]
    specifiers: ExportSpecifier[71,77]
      local: Identifier[71,72] name="d"
      exported: Identifier[76,77] name="e"
    source: Literal[85,93] value="./e.js" raw="\"./e.js\""
    attributes: ImportAttribute[101,111]
      key: Identifier[101,105] name="type"
      value: Literal[107,111] value="js" raw="\"js\""
  body[3]: ExportAllDeclaration[115,138]
    source: Literal[129,137] value="./f.js" raw="\"./f.js\""
  body[4]: ExpressionStatement[139,213]
    expression: CallExpression[139,212]
      callee: Identifier[139,140] name="f"
      arguments[0]: Literal[141,142] value=1 raw="1"
      arguments[1]: Literal[144,147] value="s" raw="\"s\""
      arguments[2]: ArrayExpression[149,158]
        elements[0]: Identifier[150,151] name="d"
        elements[1]: SpreadElement[153,157]
          argument: Identifier[156,157] name="g"
      arguments[3]: ObjectExpression[160,168]
        properties: Property[162,166] kind="init"
          key: Identifier[162,163] name="p"
          value: Identifier[165,166] name="d"
      arguments[4]: Identifier[190,191] name="a"
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
"use strict";import d from"./d.json"with{type:"json"};export{d as e}from"./e.js"with{type:"js"};export*from"./f.js";f(1,"s",[d,...g],{p:d},a);
```

## prints {"mode":"minify","visit":{"fixture":"reenter"}}: code

```
"use strict";import d from"./d.json"with{type:"json"};export{d as e}from"./e.js"with{type:"js"};export*from"./f.js";f(1,"s",[d,...g],{p:d},a);
```

## prints {"mode":"minify","visit":{"fixture":"reenter"}}: visits

```
5,0,5,73 5,0,5,73
no parse while walking
```

## parses {"entry":"parseProgram","check":{"fixture":"roundTrip"}}: tree

```
Program[0,214] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ImportDeclaration[14,61]
    specifiers: ImportDefaultSpecifier[21,22]
      local: Identifier[21,22] name="d"
    source: Literal[28,38] value="./d.json" raw="\"./d.json\""
    attributes: ImportAttribute[46,58]
      key: Identifier[46,50] name="type"
      value: Literal[52,58] value="json" raw="\"json\""
  body[2]: ExportNamedDeclaration[62,114]
    specifiers: ExportSpecifier[71,77]
      local: Identifier[71,72] name="d"
      exported: Identifier[76,77] name="e"
    source: Literal[85,93] value="./e.js" raw="\"./e.js\""
    attributes: ImportAttribute[101,111]
      key: Identifier[101,105] name="type"
      value: Literal[107,111] value="js" raw="\"js\""
  body[3]: ExportAllDeclaration[115,138]
    source: Literal[129,137] value="./f.js" raw="\"./f.js\""
  body[4]: ExpressionStatement[139,213]
    expression: CallExpression[139,212]
      callee: Identifier[139,140] name="f"
      arguments[0]: Literal[141,142] value=1 raw="1"
      arguments[1]: Literal[144,147] value="s" raw="\"s\""
      arguments[2]: ArrayExpression[149,158]
        elements[0]: Identifier[150,151] name="d"
        elements[1]: SpreadElement[153,157]
          argument: Identifier[156,157] name="g"
      arguments[3]: ObjectExpression[160,168]
        properties: Property[162,166] kind="init"
          key: Identifier[162,163] name="p"
          value: Identifier[165,166] name="d"
      arguments[4]: Identifier[190,191] name="a"
```

## parses {"entry":"parseProgram","check":{"fixture":"roundTrip"}}: check

```
{"sameProgram":true,"ids":[true,true,true,true,true,false],"argumentTypes":[3,3,27,29,1,0],"raw":true,"appended":true,"held":true,"chainedType":25,"legacyAssert":true,"children":6,"evaluated":"Literal","early":1,"deepEnd":37,"noEnd":0,"rebuilt":["Identifier","Identifier"],"readAfterRelease":"Literal","unknownRoot":"throws","unknownDeep":"throws"}
```
