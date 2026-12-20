## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] function[19,27] name[28,29] ([29,30] )[30,31] {[32,33] }[33,34] const[35,40] name[41,42] =[43,44] ([45,46] )[46,47] =>[48,50] num[51,52] ;[52,53] export[54,60] {[61,62] name[63,64] ,[64,65] name[66,67] ,[67,68] name[69,70] }[71,72] ;[72,73] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: VariableDeclaration[0,18] kind="const"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,7] name="f"
      init: ArrowFunctionExpression[10,17] expression
        body: Literal[16,17] value=1 raw="1"
  body[1]: FunctionDeclaration[19,34]
    id: Identifier[28,29] name="g"
    body: BlockStatement[32,34]
  body[2]: VariableDeclaration[35,53] kind="const"
    declarations: VariableDeclarator[41,52]
      id: Identifier[41,42] name="h"
      init: ArrowFunctionExpression[45,52] expression
        body: Literal[51,52] value=2 raw="2"
  body[3]: ExportNamedDeclaration[54,73]
    specifiers[0]: ExportSpecifier[63,64]
      local: Identifier[63,64] name="f"
      exported: Identifier[63,64] name="f"
    specifiers[1]: ExportSpecifier[66,67]
      local: Identifier[66,67] name="g"
      exported: Identifier[66,67] name="g"
    specifiers[2]: ExportSpecifier[69,70]
      local: Identifier[69,70] name="h"
      exported: Identifier[69,70] name="h"
```

## prints {"mode":"beautify"}: code

```
const f = () => 1;
function g() {}
const h = () => 2;
export { f, g, h };
```

## prints {"mode":"minify"}: code

```
const f=()=>1;function g(){}const h=()=>2;export{f,g,h};
```

## prints {"mode":"copy"}: code

```
const f = () => 1;
function g() {}
const h = () => 2;
export { f, g, h };

```
