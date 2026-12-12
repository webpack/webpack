## tokenizes: tokens

```
import[0,6] {[7,8] name[9,22] name[23,25] name[26,31] }[32,33] name[34,38] string[39,43|40,42]="fs" ;[43,44] function[45,53] name[54,63] ([63,64] name[64,70] )[70,71] {[72,73] }[73,74] const[75,80] {[81,82] name[83,96] =[97,98] name[99,104] }[105,106] =[107,108] {[109,110] }[110,111] ;[111,112] name[113,122] ([122,123] {[123,124] name[125,138] }[139,140] )[140,141] ;[141,142] {[143,144] const[146,151] {[152,153] name[154,167] =[168,169] name[170,175] }[176,177] =[178,179] {[180,181] }[181,182] ;[182,183] name[185,194] ([194,195] {[195,196] name[197,210] }[211,212] )[212,213] ;[213,214] }[215,216] export[217,223] {[224,225] name[226,239] }[240,241] ;[241,242] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body[0]: ImportDeclaration[0,44]
    specifiers: ImportSpecifier[9,31]
      imported: Identifier[9,22] name="writeFileSync"
      local: Identifier[26,31] name="write"
    source: Literal[39,43] value="fs" raw="\"fs\""
  body[1]: FunctionDeclaration[45,74]
    id: Identifier[54,63] name="doNothing"
    params: Identifier[64,70] name="object"
    body: BlockStatement[72,74]
  body[2]: VariableDeclaration[75,112] kind="const"
    declarations: VariableDeclarator[81,111]
      id: ObjectPattern[81,106]
        properties: Property[83,104] shorthand kind="init"
          key: Identifier[83,96] name="writeFileSync"
          value: AssignmentPattern[83,104]
            left: Identifier[83,96] name="writeFileSync"
            right: Identifier[99,104] name="write"
      init: ObjectExpression[109,111]
  body[3]: ExpressionStatement[113,142]
    expression: CallExpression[113,141]
      callee: Identifier[113,122] name="doNothing"
      arguments: ObjectExpression[123,140]
        properties: Property[125,138] shorthand kind="init"
          key: Identifier[125,138] name="writeFileSync"
          value: Identifier[125,138] name="writeFileSync"
  body[4]: BlockStatement[143,216]
    body[0]: VariableDeclaration[146,183] kind="const"
      declarations: VariableDeclarator[152,182]
        id: ObjectPattern[152,177]
          properties: Property[154,175] shorthand kind="init"
            key: Identifier[154,167] name="writeFileSync"
            value: AssignmentPattern[154,175]
              left: Identifier[154,167] name="writeFileSync"
              right: Identifier[170,175] name="write"
        init: ObjectExpression[180,182]
    body[1]: ExpressionStatement[185,214]
      expression: CallExpression[185,213]
        callee: Identifier[185,194] name="doNothing"
        arguments: ObjectExpression[195,212]
          properties: Property[197,210] shorthand kind="init"
            key: Identifier[197,210] name="writeFileSync"
            value: Identifier[197,210] name="writeFileSync"
  body[5]: ExportNamedDeclaration[217,242]
    specifiers: ExportSpecifier[226,239]
      local: Identifier[226,239] name="writeFileSync"
      exported: Identifier[226,239] name="writeFileSync"
```

## prints {"mode":"beautify"}: code

```
import { writeFileSync as write } from "fs";
function doNothing(object) {}
const { writeFileSync = write } = {};
doNothing({ writeFileSync: writeFileSync });
{
  const { writeFileSync = write } = {};
  doNothing({ writeFileSync: writeFileSync });
}
export { writeFileSync };
```

## prints {"mode":"minify"}: code

```
import{writeFileSync as write}from"fs";function doNothing(object){}const{writeFileSync=write}={};doNothing({writeFileSync:writeFileSync});{const{writeFileSync=write}={};doNothing({writeFileSync:writeFileSync})}export{writeFileSync};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import{writeFileSync as write}from"fs";function doNothing(object){}let{writeFileSync=write}={};writeFileSync;{let{writeFileSync=write}={};writeFileSync}export{writeFileSync};
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":true},"module":true}: code

```
import{writeFileSync as i}from"fs";function t(i){}let{writeFileSync:e=i}={};e;{let{writeFileSync:e=i}={};e}export{e as writeFileSync};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"format":{"shorthand":false}}: code

```
import{writeFileSync as write}from"fs";function doNothing(object){}let{writeFileSync=write}={};writeFileSync;{let{writeFileSync=write}={};writeFileSync}export{writeFileSync};
```

## prints {"mode":"copy"}: code

```
import { writeFileSync as write } from "fs";
function doNothing(object) {}
const { writeFileSync = write } = {};
doNothing({ writeFileSync });
{
	const { writeFileSync = write } = {};
	doNothing({ writeFileSync });
}
export { writeFileSync };

```
